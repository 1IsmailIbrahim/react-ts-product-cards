import { DraftErrors, ProductDraft } from "../types";

const urlPattern = /^https?:\/\/[^\s/$.?#].[^\s]*$/i;

export const validateDraft = (d: ProductDraft): DraftErrors => {
  const errors: DraftErrors = {};
  const title = d.title.trim();
  const description = d.description.trim();
  const price = Number(d.price);

  if (title.length < 3 || title.length > 80) errors.title = "Use between 3 and 80 characters.";
  if (description.length < 10 || description.length > 500) errors.description = "Use between 10 and 500 characters.";
  if (!urlPattern.test(d.imageURL.trim())) errors.imageURL = "Paste a full image link starting with https://";
  if (!d.price.trim() || Number.isNaN(price) || price <= 0) errors.price = "Enter a price above zero.";

  return errors;
};
