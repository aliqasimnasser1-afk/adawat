import test from 'node:test';
import assert from 'node:assert/strict';
import { MODES } from '../tools/case-converter/logic.js';

test('الصيغ الكتابية', () => {
  assert.equal(MODES.title("don't STOP the music"), "Don't Stop The Music");
  assert.equal(MODES.sentence('HELLO THERE. how are you? i am fine'), 'Hello there. How are you? I am fine');
});
test('صيغ البرمجة لكل سطر على حدة', () => {
  assert.equal(MODES.camel('user first name\nOrder-ID'), 'userFirstName\norderId');
  assert.equal(MODES.snake('userFirstName'), 'user_first_name');
  assert.equal(MODES.kebab('Hello, World 2'), 'hello-world-2');
  assert.equal(MODES.pascal('hello world'), 'HelloWorld');
});
