// Recognize automatically HTML attributes on components props
export type DynamicProps<T extends HTMLElement> = Partial<Omit<T, keyof Element>> & {
  [key: string]: any;
};