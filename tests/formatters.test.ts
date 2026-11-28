import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseVideoTime, toTimeLabel } from '../src/utils/formatters.ts'

test('toTimeLabel pads seconds under ten', () => {
  assert.equal(toTimeLabel(0), '0:00')
  assert.equal(toTimeLabel(9), '0:09')
  assert.equal(toTimeLabel(59), '0:59')
})

test('toTimeLabel keeps the m:ss shape below one hour', () => {
  assert.equal(toTimeLabel(60), '1:00')
  assert.equal(toTimeLabel(125), '2:05')
  assert.equal(toTimeLabel(600), '10:00')
  assert.equal(toTimeLabel(3599), '59:59')
})

test('toTimeLabel switches to h:mm:ss at one hour and above', () => {
  assert.equal(toTimeLabel(3600), '1:00:00')
  assert.equal(toTimeLabel(3661), '1:01:01')
  assert.equal(toTimeLabel(7325), '2:02:05')
  assert.equal(toTimeLabel(36000), '10:00:00')
})

test('toTimeLabel truncates fractional seconds', () => {
  assert.equal(toTimeLabel(3600.9), '1:00:00')
  assert.equal(toTimeLabel(59.9), '0:59')
})

test('toTimeLabel clamps invalid and negative input', () => {
  assert.equal(toTimeLabel(-5), '0:00')
  assert.equal(toTimeLabel(Number.NaN), '0:00')
  assert.equal(toTimeLabel(Number.POSITIVE_INFINITY), '0:00')
})

test('parseVideoTime reads m:ss and h:mm:ss', () => {
  assert.equal(parseVideoTime('2:05'), 125)
  assert.equal(parseVideoTime('1:01:01'), 3661)
  assert.equal(parseVideoTime('90'), 90)
})
