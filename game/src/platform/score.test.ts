import {afterEach,describe,expect,it,vi} from 'vitest'
vi.mock('../content/recordings',()=>({recordedLines:new Set(['A11_defence'])}))
import {setVoice,speakLine,stopVoice} from './score'

class FakeAudio{
 static instances:FakeAudio[]=[]
 volume=1
 onended:(()=>void)|undefined
 onerror:(()=>void)|undefined
 constructor(public src:string){FakeAudio.instances.push(this)}
 play(){return Promise.resolve()}
 pause(){}
}
class FakeSpeech{
 static instances:FakeSpeech[]=[]
 volume=1;rate=1;onend:(()=>void)|undefined
 constructor(public text:string){FakeSpeech.instances.push(this)}
}
afterEach(()=>{stopVoice();setVoice(false);FakeAudio.instances=[];vi.unstubAllGlobals()})
describe('recorded dialogue',()=>{
 it('prefers a supplied take and falls back if it cannot play',()=>{
  vi.stubGlobal('Audio',FakeAudio)
  setVoice(true)
  speakLine('A11_defence')
  expect(FakeAudio.instances[0].src).toContain('performances/A11_defence.mp3')
  FakeAudio.instances[0].onerror?.()
  expect(FakeAudio.instances[1].src).toContain('voices/A11_defence.mp3')
 })
 it('uses the existing clip when there is no take and stops when muted',()=>{
  vi.stubGlobal('Audio',FakeAudio)
  setVoice(true)
  speakLine('A11_claim')
  expect(FakeAudio.instances[0].src).toContain('voices/A11_claim.mp3')
  setVoice(false)
  speakLine('A11_claim')
  expect(FakeAudio.instances).toHaveLength(1)
 })
 it('speaks visible text when a clip cannot be loaded',()=>{
  vi.stubGlobal('Audio',FakeAudio)
  vi.stubGlobal('SpeechSynthesisUtterance',FakeSpeech)
  vi.stubGlobal('window',{speechSynthesis:{speak:vi.fn(),cancel:vi.fn()}})
  setVoice(true)
  speakLine('A11_claim','The sandwich has filed a complaint.')
  FakeAudio.instances[0].onerror?.()
  expect(FakeSpeech.instances[0].text).toBe('The sandwich has filed a complaint.')
 })
})
