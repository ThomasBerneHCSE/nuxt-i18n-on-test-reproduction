export enum Locale {
  EnUs = 'en',
  FrFr = 'fr',
}

export type NavigateLocalePath = Parameters<
  ReturnType<typeof useLocalePath>
>[0];
