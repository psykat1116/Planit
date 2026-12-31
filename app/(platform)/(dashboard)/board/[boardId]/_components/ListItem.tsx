"use client";
import React, { ElementRef, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Draggable, Droppable } from "@hello-pangea/dnd";
import { ListWithCards } from "@/types";
import ListHeader from "./ListHeader";
import CardForm from "./CardForm";
import CardItem from "./CardItem";

interface ListItemProps {
  index: number;
  data: ListWithCards;
  isDragDisabled: boolean;
}

const ListItem: React.FC<ListItemProps> = ({ index, data, isDragDisabled }) => {
  const textareaRef = useRef<ElementRef<"textarea">>(null);
  const [isEditing, setIsEditing] = useState(false);
  const DisableEditing = () => setIsEditing(false);
  const EnableEditing = () => {
    setIsEditing(true);
    setTimeout(() => {
      textareaRef.current?.focus();
    });
  };
  return (
    <Draggable
      draggableId={data.id}
      index={index}
      isDragDisabled={isDragDisabled}
    >
      {(provided) => (
        <li
          {...provided.draggableProps}
          ref={provided.innerRef}
          className="shrink-0 h-full w-72 select-none"
        >
          <div
            {...provided.dragHandleProps}
            className="w-full rounded-xl bg-[#f1f1f4] pb-2"
          >
            <ListHeader
              data={data}
              cardCount={data.cards.length}
              onAddCard={EnableEditing}
            />
            <Droppable droppableId={data.id} type="card">
              {(provided, snapshot) => (
                <ol
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={cn(
                    "mx-1 flex min-h-3 flex-col rounded-lg px-1 pt-1 transition-colors",
                    snapshot.isDraggingOver && "bg-brand/10"
                  )}
                >
                  {data.cards.map((card, index) => (
                    <CardItem
                      key={card.id}
                      index={index}
                      data={card}
                      isDragDisabled={isDragDisabled}
                    />
                  ))}
                  {provided.placeholder}
                </ol>
              )}
            </Droppable>
            <CardForm
              ref={textareaRef}
              isEditing={isEditing}
              EnableEditing={EnableEditing}
              DisableEditing={DisableEditing}
              listId={data.id}
            />
          </div>
        </li>
      )}
    </Draggable>
  );
};

export default ListItem;
