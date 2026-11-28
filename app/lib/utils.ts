export const getInitials = (userName?: string) => {
  if (userName) {
    const res = userName
      .split(" ")
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
    return res;
  } else return "UN";
};
