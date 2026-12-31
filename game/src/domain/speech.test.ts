import {describe,it,expect} from 'vitest'
import {prepareSpeech,numberWords} from './speech'

describe('spoken dialogue',()=>{
 it('reads clock times as times, including whole hours and leading minutes',()=>{
  expect(prepareSpeech('The clock jumps from 11:59 to 1.00.')).toBe('The clock jumps from eleven fifty nine to one.')
  expect(prepareSpeech('At 12:07 and at 1:00 pm.')).toBe('At twelve oh seven and at one in the afternoon.')
  expect(prepareSpeech('The clock reads 1.30 a.m.')).toBe('The clock reads one thirty in the morning.')
  expect(prepareSpeech('At 00:00, then 13:15.')).toBe('At midnight, then one fifteen in the afternoon.')
 })
 it('reads years, quantities, ordinals and decimals without reading punctuation',()=>{
  expect(prepareSpeech('Since 1986, there are 846 messages.')).toBe('Since nineteen eighty six, there are eight hundred forty six messages.')
  expect(prepareSpeech('Lot 12 is the 21st lot.')).toBe('Lot twelve is the twenty first lot.')
  expect(prepareSpeech('The value is 3.14.')).toBe('The value is three point one four.')
  expect(prepareSpeech('It costs $1.00.')).toBe('It costs one dollar.')
  expect(numberWords(1001)).toBe('one thousand one')
 })
 it('leaves ordinary dialogue alone',()=>{
  expect(prepareSpeech('We’re out. Can you cover until Sunday?')).toBe('We’re out. Can you cover until Sunday?')
 })
})
