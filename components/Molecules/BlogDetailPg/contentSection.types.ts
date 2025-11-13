// contentSection.types.ts

export type WPPostRenderedField = {
  rendered: string;
  protected?: boolean;
};

export type WPPost = {
  id?: number;
  date?: string;
  modified?: string; // <- optional now
  slug?: string;
  link?: string; // <- optional now
  title?: WPPostRenderedField;
  content: WPPostRenderedField;
  excerpt?: WPPostRenderedField;
  // acf?: Record<string, unknown>;
};

export type ContentSectionProps = {
  data?: WPPost | null;
};
