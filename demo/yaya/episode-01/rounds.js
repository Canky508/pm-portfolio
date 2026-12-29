'use strict';
// The pilot's eight existing questions keep their identity. Each new pair fills a missing skill.
const exercises = (() => {
  const kinds = ['词义', '拼写', '搭配'];
  const more = [
    [
      'generous',
      '词义',
      'The generous goldsmith gave his apprentice a new set of tools.\ngenerous 在这里形容金匠怎样？',
      '大方',
      ['严厉', '谨慎', '大方'],
      '他主动送学徒一套新工具。generous 在这里指慷慨大方。'
    ],
    [
      'fate',
      '词义',
      'The fate of the missing jewels was unknown.\nfate 在这里指什么？',
      '最终下落',
      ['最终下落', '最初价值', '制作工艺'],
      'the fate of sth 指某物的结局或最终遭遇。'
    ],
    [
      'invisible',
      '词义',
      'In the dark, the fine thread was almost invisible.\n那根细线怎么了？',
      '几乎看不见',
      ['快要断了', '几乎看不见', '已经消失了'],
      'invisible 表示看不见，不一定是真的消失。'
    ],
    [
      'treasure',
      '词义',
      'The chest was filled with treasure.\ntreasure 在这里指什么？',
      '财宝',
      ['线索', '信件', '财宝'],
      '这里是满箱的金银财宝。treasure 也可作动词，意为珍视。'
    ],
    [
      'swear',
      '词义',
      'I swear I saw him at the door.\n说话人想表达什么？',
      '起誓说自己确实看见了',
      ['起誓说自己确实看见了', '怀疑自己看错了', '命令对方离开'],
      'swear 在这里表示郑重保证，不是骂人。'
    ],
    [
      'precious',
      '拼写',
      'The ring was too ____ to leave behind.\n贵重的 · 8 个字母',
      'precious',
      [],
      '注意结尾是 -cious。a precious ring：一枚贵重的戒指。'
    ],
    [
      'generous',
      '拼写',
      'It was ____ of her to give away so much.\n慷慨的 · 8 个字母',
      'generous',
      [],
      'It was generous of her to … 表示她做这件事很慷慨。'
    ],
    [
      'mystery',
      '拼写',
      'Who wrote the note is still a ____.\n谜团 · 7 个字母',
      'mystery',
      [],
      '单数 mystery，复数 mysteries。'
    ],
    [
      'identification',
      '拼写',
      'The stone was sent to a laboratory for ____.\n鉴定 · 14 个字母',
      'identification',
      [],
      '动词 identify，名词 identification，注意 -fication。'
    ],
    [
      'swear',
      '拼写',
      'I ____ to tell the truth.\n发誓 · 5 个字母',
      'swear',
      [],
      'swear 的过去式是 swore，过去分词是 sworn。'
    ],
    [
      'precious',
      '搭配',
      'Rubies and diamonds are precious ____.\n红宝石和钻石都是宝石。',
      'stones',
      ['stones', 'metals', 'fabrics'],
      'precious stones 指宝石；precious metals 则是贵金属。'
    ],
    [
      'mystery',
      '搭配',
      'One clue helped the detective ____ the mystery.\n一条线索帮助侦探解开了谜团。',
      'solve',
      ['wear', 'solve', 'pour'],
      'solve a mystery 表示解开谜团。'
    ],
    [
      'fate',
      '搭配',
      'By a strange ____ of fate, the two met again.\n命运奇妙地一转，两人又见了面。',
      'twist',
      ['bend', 'fold', 'twist'],
      'a twist of fate 表示意想不到的命运转折。'
    ],
    [
      'invisible',
      '搭配',
      'The mark was invisible ____ the naked eye.\n这个印记肉眼看不见。',
      'to',
      ['on', 'to', 'at'],
      'invisible to the naked eye：肉眼看不见的。'
    ],
    [
      'identification',
      '搭配',
      'They sent the ring to an expert ____ identification.\n他们把戒指送去请专家鉴定。',
      'for',
      ['of', 'at', 'for'],
      'send something for identification：把某物送去鉴定。'
    ],
    [
      'treasure',
      '搭配',
      'The children went on a treasure ____ in the garden.\n孩子们在花园里参加寻宝活动。',
      'hunt',
      ['watch', 'march', 'hunt'],
      'go on a treasure hunt：参加寻宝活动。'
    ]
  ];
  const id = (word, kind) => word + ':' + kind;
  function build(legacy, terms, core, pages) {
    const source = {};
    for (const p of pages) for (const part of p.parts) for (const w of part.words || []) source[w.id] ??= p.key;
    const deck = {};
    const add = q => {
      const uid = id(q.word, q.kind);
      if (deck[uid] || !core.includes(q.word) || !kinds.includes(q.kind) || source[q.word] !== q.key)
        throw Error('题目或出处冲突 ' + uid);
      if (q.kind === '拼写') {
        const pieces = terms[q.word].spelling.tokens;
        if (
          q.answer !== q.word ||
          q.prompt.toLowerCase().includes(q.answer) ||
          [...pieces.join('')].sort().join('') !== [...q.word].sort().join('')
        )
          throw Error('拼写校验失败 ' + uid);
      } else if (q.options.length !== 3 || new Set(q.options).size !== 3 || !q.options.includes(q.answer))
        throw Error('选项校验失败 ' + uid);
      deck[uid] = { ...q, uid };
    };
    legacy.forEach(add);
    for (const [word, kind, prompt, answer, options, why] of more)
      add({ word, kind, prompt, answer, options, why, key: source[word] });
    const groups = kinds.map((kind, index) => core.map((_, n) => deck[id(core[(n + index * 3) % core.length], kind)]));
    const context = Object.keys(source).filter(w => !core.includes(w));
    if (groups.flat().some(q => !q) || core.length !== 8 || context.length !== 18) throw Error('首话覆盖不完整');
    return { kinds, deck, groups, context, source };
  }
  return { build, id };
})();
