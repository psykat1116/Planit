/** Makes Clerk's forms match Planit's own buttons, inputs and font. */
export const authAppearance = {
  variables: {
    colorPrimary: "#171717",
    colorDanger: "#dc2626",
    borderRadius: "0.375rem",
    fontFamily: "inherit",
  },
  elements: {
    rootBox: { width: "100%" },
    cardBox: { width: "100%", boxShadow: "none", border: "none" },
    card: { boxShadow: "none", border: "none", padding: "0.25rem" },
    headerTitle: { fontSize: "1.5rem", lineHeight: "2rem" },
    formFieldInput: { height: "2.5rem" },
    socialButtonsBlockButton: { height: "2.5rem" },
    formButtonPrimary: {
      height: "2.5rem",
      backgroundImage: "none",
      boxShadow: "none",
      "&::after": { display: "none" },
    },
    footer: { background: "none" },
    footerActionLink: { color: "#a21caf" },
  },
};
