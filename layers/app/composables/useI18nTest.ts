export const useI18nTest = () => {
  const { t } = useNuxtApp().$i18n;

  navigateTo(useLocalePath()({name:'index'}))

  return { t };
}
