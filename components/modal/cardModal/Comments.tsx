"use client";
import React, { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { Comment } from "@prisma/client";
import { formatDistanceToNow } from "date-fns";
import { createComment } from "@/actions/CreateComment";
import { deleteComment } from "@/actions/DeleteComment";
import ConfirmDelete from "@/components/ConfirmDelete";
import PersonAvatar from "@/components/PersonAvatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useCardMutation } from "@/hooks/useCardMutation";
import { CardDetails } from "@/types";

interface CommentItemProps {
  comment: Comment;
  isOwn: boolean;
}

const CommentItem = ({ comment, isOwn }: CommentItemProps) => {
  const remove = useCardMutation(comment.cardId, deleteComment);
  return (
    <li className="flex gap-x-3">
      <span aria-hidden>
        <PersonAvatar
          name={comment.userName}
          image={comment.userImage}
          className="h-8 w-8"
        />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex min-h-8 items-center gap-x-2 text-sm">
          <span className="truncate font-medium text-neutral-900">
            {comment.userName}
          </span>
          <span className="shrink-0 text-xs text-neutral-600">
            {formatDistanceToNow(new Date(comment.createdAt), {
              addSuffix: true,
            })}
          </span>
          {isOwn && (
            <div className="ml-auto shrink-0">
              <ConfirmDelete
                title="comment"
                disabled={remove.isPending}
                onConfirm={() => remove.mutate({ id: comment.id })}
              />
            </div>
          )}
        </div>
        <p className="whitespace-pre-wrap text-sm text-neutral-800 wrap-break-word">
          {comment.text}
        </p>
      </div>
    </li>
  );
};

const Comments = ({ data }: { data: CardDetails }) => {
  const { userId } = useAuth();
  const [text, setText] = useState("");
  const add = useCardMutation(data.id, createComment);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    add.mutate({ cardId: data.id, text }, { onSuccess: () => setText("") });
  };

  return (
    <section>
      <h3 className="mb-2 text-sm font-semibold text-neutral-900">Comments</h3>
      <form onSubmit={onSubmit} className="space-y-2">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={2000}
          rows={2}
          placeholder="Write a comment"
          aria-label="Write a comment"
          className="min-h-16 resize-none text-sm"
        />
        {text.trim() && (
          <Button type="submit" size="sm" disabled={add.isPending}>
            Comment
          </Button>
        )}
      </form>
      {data.comments.length > 0 && (
        <ol className="mt-4 space-y-4">
          {data.comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              isOwn={comment.userId === userId}
            />
          ))}
        </ol>
      )}
    </section>
  );
};

export default Comments;
