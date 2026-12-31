interface Person {
  firstName: string | null;
  lastName: string | null;
}

export const getDisplayName = (
  { firstName, lastName }: Person,
  fallback = "Someone"
) => [firstName, lastName].filter(Boolean).join(" ") || fallback;
