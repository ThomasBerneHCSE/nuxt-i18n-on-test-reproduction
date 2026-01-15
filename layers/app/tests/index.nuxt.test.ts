import {describe, it, expect} from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import IndexPage from '~/layers/app/pages/index.vue'

// Uncomment this block to see a difference on the `npm run test` script
describe('Index Page', () => {
  it('renders welcome message', async () => {
    const wrapper = await mountSuspended(IndexPage)
    
    expect(wrapper.text()).toContain('Bienvenue dans notre application Nuxt.js !')
  })
})

describe('useI18nTest', () => {
  it('renders welcome message', async () => {
    const { t } = useI18nTest()

    expect(t('welcome')).toBe('Bienvenue dans notre application Nuxt.js !')
    expect(useRoute().name).toBe('index___fr')
  })
})
