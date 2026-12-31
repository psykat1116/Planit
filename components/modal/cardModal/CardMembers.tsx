"use client";
import React from "react";
import { useOrganization } from "@clerk/nextjs";
import { Plus } from "lucide-react";
import { setCardMember } from "@/actions/SetCardMember";
import PersonAvatar from "@/components/PersonAvatar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useCardMutation } from "@/hooks/useCardMutation";
import { getDisplayName } from "@/lib/displayName";
import { CardDetails } from "@/types";

interface Person {
  userId: string;
  userName: string;
  userImage: string;
}

const MemberPicker = ({ data }: { data: CardDetails }) => {
  const { memberships } = useOrganization({
    memberships: { infinite: true, pageSize: 50 },
  });

  const workspacePeople = (memberships?.data ?? []).flatMap<Person>(
    ({ publicUserData }) =>
      publicUserData?.userId
        ? [
            {
              userId: publicUserData.userId,
              userName: getDisplayName(
                publicUserData,
                publicUserData.identifier
              ),
              userImage: publicUserData.imageUrl,
            },
          ]
        : []
  );
  // Someone who left the workspace can still be taken off the card.
  const formerPeople = memberships?.hasNextPage
    ? []
    : data.members.filter(
        ({ userId }) => !workspacePeople.some((p) => p.userId === userId)
      );
  const people = [...workspacePeople, ...formerPeople];

  const { mutate } = useCardMutation(
    data.id,
    setCardMember,
    (card, { cardId, userId, on }) => {
      const person = people.find((p) => p.userId === userId);
      const others = card.members.filter((p) => p.userId !== userId);
      return {
        members:
          on && person
            ? [...others, { ...person, cardId, createdAt: new Date() }]
            : others,
      };
    }
  );

  if (!memberships || (memberships.isLoading && !people.length)) {
    return <p className="text-sm text-neutral-600">Loading members...</p>;
  }

  return (
    <>
      <ul>
        {people.map(({ userId, userName, userImage }) => (
          <li key={userId}>
            <label className="flex min-h-10 cursor-pointer items-center gap-x-2.5 rounded-md px-1.5 text-sm hover:bg-neutral-100">
              <input
                type="checkbox"
                className="h-4 w-4 shrink-0 accent-brand"
                checked={data.members.some((m) => m.userId === userId)}
                onChange={(e) =>
                  mutate({ cardId: data.id, userId, on: e.target.checked })
                }
              />
              <span aria-hidden>
                <PersonAvatar name={userName} image={userImage} />
              </span>
              <span className="truncate">{userName}</span>
            </label>
          </li>
        ))}
      </ul>
      {memberships.hasNextPage && (
        <Button
          variant="outline"
          size="sm"
          className="mt-2 w-full"
          disabled={memberships.isFetching}
          onClick={() => memberships.fetchNext()}
        >
          Show more
        </Button>
      )}
    </>
  );
};

const CardMembers = ({ data }: { data: CardDetails }) => (
  <div className="flex flex-wrap items-center gap-1.5">
    {data.members.map(({ userId, userName, userImage }) => (
      <PersonAvatar key={userId} name={userName} image={userImage} />
    ))}
    <Popover modal>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 px-2 font-normal text-neutral-700"
        >
          {data.members.length === 0 && <Plus className="mr-1 h-4 w-4" />}
          {data.members.length ? "Edit" : "Add"}
          <span className="sr-only"> members</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        collisionPadding={16}
        className="max-h-(--radix-popover-content-available-height) w-72 overflow-y-auto p-3"
      >
        <p className="mb-2 text-sm font-semibold">Members</p>
        <MemberPicker data={data} />
      </PopoverContent>
    </Popover>
  </div>
);

export default CardMembers;
