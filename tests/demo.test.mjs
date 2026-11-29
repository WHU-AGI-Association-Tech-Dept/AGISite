import test from 'node:test';
import assert from 'node:assert/strict';
import { validateDraft, readDrafts, filterWorks } from '../src/lib/demo.ts';

const draft = { id: 'example', title: '校园助手', category: '项目作品', summary: '一个交流中的项目', description: '详细介绍', url: 'https://example.com', updatedAt: '2000-01-01T00:00:00Z' };

test('draft validation rejects missing fields, oversized content, and unsafe links', () => {
  assert.equal(validateDraft(draft), '');
  assert(validateDraft({ ...draft, title: '  ' }));
  assert(validateDraft({ ...draft, title: '字'.repeat(81) }));
  assert(validateDraft({ ...draft, category: 'unknown' }));
  assert(validateDraft({ ...draft, summary: '' }));
  assert(validateDraft({ ...draft, summary: '字'.repeat(241) }));
  assert(validateDraft({ ...draft, description: '字'.repeat(10001) }));
  for (const url of ['javascript:alert(1)', 'data:text/html,test', 'file:///tmp/example', 'invalid']) {
    assert(validateDraft({ ...draft, url }), url);
  }
  assert.equal(validateDraft({ ...draft, url: '' }), '');
});

test('local drafts recover from malformed storage and discard invalid records', () => {
  assert.deepEqual(readDrafts(null), []);
  assert.deepEqual(readDrafts('not json'), []);
  assert.deepEqual(readDrafts('{"id":"example"}'), []);
  const records = [draft, null, {}, { ...draft, url: 'javascript:alert(1)' }, { ...draft, title: 42 }, { ...draft, updatedAt: 'invalid' }];
  assert.deepEqual(readDrafts(JSON.stringify(records)), [draft]);
});

test('showcase search combines category and keywords, including tags', () => {
  const works = [
    { title: '校园助手', category: '项目作品', summary: '问答', tags: ['Agent'] },
    { title: '论文笔记', category: '学习记录', summary: '共读', tags: ['阅读'] },
  ];
  assert.equal(filterWorks(works, '', '').length, 2);
  assert.deepEqual(filterWorks(works, ' AGENT ', '项目作品'), [works[0]]);
  assert.deepEqual(filterWorks(works, '共读', ''), [works[1]]);
  assert.deepEqual(filterWorks(works, 'Agent', '学习记录'), []);
});
