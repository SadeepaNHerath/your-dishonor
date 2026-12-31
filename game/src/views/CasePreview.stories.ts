import type {Meta, StoryObj} from '@storybook/svelte-vite'
import CasePreview from './CasePreview.svelte'
import {findings,orderIds} from '../domain/content'
const meta={
 title:'Writing/Hearing',component:CasePreview,
 argTypes:{caseId:{control:'select',options:['A11','B11','C1']},finding:{control:'select',options:findings},order:{control:'select',options:orderIds}},
 args:{caseId:'A11',finding:'Guilty',order:'Gold'}
} satisfies Meta<typeof CasePreview>
export default meta
export const Sandwich:StoryObj<typeof meta>={}
export const Soup:StoryObj<typeof meta>={args:{caseId:'B11'}}
export const Bell:StoryObj<typeof meta>={args:{caseId:'C1'}}
