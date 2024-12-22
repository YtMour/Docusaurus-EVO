const fs = require('fs');
const path = require('path');
const ROOT = 'D:/Github/Docusaurus-EVO/my-site';
let fails = 0;
function rep(file, pairs) {
  const p = path.join(ROOT, file);
  let s = fs.readFileSync(p, 'utf8');
  for (const pr of pairs) {
    if (!s.includes(pr[0])) { console.log('MISS ' + file + ': ' + pr[0].slice(0,50)); fails++; continue; }
    s = s.replace(pr[0], pr[1]);
  }
  fs.writeFileSync(p, s);
  console.log('OK   ' + file);
}

// overview —— 用行级切片，避开长模板串
(function overview() {
  const p = path.join(ROOT, 'docs/evo-cup/overview.mdx');
  let s = fs.readFileSync(p, 'utf8');
  const pairs = [
    ['description: EVO CUP 是什么、谁在用、官网有哪些页面、玩家与组织者两条路线怎么读这套文档',
     'description: EVO CUP 是什么、谁在用、官网有哪些页面、玩家怎么读这套文档'],
    ['组织者自建的分站用各自域名，以他给你的地址为准；管理后台在地址后面加 `/admin`。',
     '组织者自建的分站用各自域名，以他给你的地址为准。'],
  ];
  for (const pr of pairs) {
    if (!s.includes(pr[0])) { console.log('MISS overview: ' + pr[0].slice(0,40)); fails++; } else s = s.replace(pr[0], pr[1]);
  }
  // 谁在用表格：删组织者行 + 共用段
  s = s.replace(
    '| 玩家 | 注册账号、建队招人、报名参赛、打比赛、看积分与 ELO、维护个人档案 | [玩家指南](#玩家路线) |\n| 组织者 / 裁判 | 建赛事、审报名、排赛程、录分、调 ELO、判罚与申诉 | [组织者指南](#组织者路线) |\n\n两条路线共用一套账号与站点：组织者首先是玩家，玩家侧的一切后台都能看；后台只是多了「运营 / 内容 / 社区 / 系统」四组、23 个管理页面。',
    '| 玩家 | 注册账号、建队招人、报名参赛、打比赛、看积分与 ELO、维护个人档案 | [玩家指南](#玩家路线) |\n\n办赛、审报名、录分这些活由赛事组的组织者与裁判承担，你只需要知道找谁、在哪提。'
  );
  // 组织者路线整节（## 组织者路线 到 ## 接下来读什么 之前）
  s = s.replace(/## 组织者路线\n[\s\S]*?\n\n## 接下来读什么/, '## 接下来读什么');
  // 表格：删组织者行 + FAQ 描述
  s = s.replace(
    '| [组织者](/docs/evo-cup/organizers/console) | 后台总览、建赛、报名审核、赛程赛果、ELO 与判罚、批量工具 |\n| [FAQ](/docs/evo-cup/faq/players) | 玩家按症状自查、组织者按症状自查 |',
    '| [FAQ](/docs/evo-cup/faq/players) | 玩家按症状自查 |'
  );
  fs.writeFileSync(p, s);
  console.log('OK   overview.mdx');
})();

rep('docs/evo-cup/players/board.mdx', [
  ['（组织者自建的分站域名同样能进，以他给你的地址为准；见[管理后台总览](/docs/evo-cup/organizers/console)）',
   '（组织者自建的分站域名同样能进，以他给你的地址为准）'],
  ['想自己办一场？办赛申请的入口就在这张列表页上（登录后可提交），审核流程见[创建与编辑赛事](/docs/evo-cup/organizers/tournaments)。',
   '想自己办一场？办赛申请的入口就在这张列表页上（登录后可提交），赛事组会审核。'],
  ['更多排障见[玩家 FAQ](/docs/evo-cup/faq/players) 与[组织者 FAQ](/docs/evo-cup/faq/staff)。',
   '更多排障见[玩家 FAQ](/docs/evo-cup/faq/players)。'],
]);
rep('docs/evo-cup/players/community.mdx', [
  ['资讯由组织者维护，入口在后台「内容 → 资讯」，见[管理后台总览](/docs/evo-cup/organizers/console)。', '资讯由赛事组维护。'],
  ['治理侧有撤回、禁言、屏蔽词库与举报账本，动手的人是有权限的赛事组，见[管理后台总览](/docs/evo-cup/organizers/console)。',
   '治理侧有撤回、禁言、屏蔽词库与举报账本，动手的人是有权限的赛事组。'],
  ['必要时开一条判罚，判罚与申诉见[ELO 调整、判罚与申诉](/docs/evo-cup/organizers/elo-penalties)。', '必要时开一条判罚。'],
]);
rep('docs/evo-cup/players/elo.mdx', [
  ['赛果导入、选手绑定与手动改分的组织者侧细节：[ELO 调整、判罚与申诉](/docs/evo-cup/organizers/elo-penalties)；按症状自查的条目：[玩家 FAQ](/docs/evo-cup/faq/players)。',
   '按症状自查的条目：[玩家 FAQ](/docs/evo-cup/faq/players)。'],
]);
rep('docs/evo-cup/players/matches.mdx', [
  ['找本场裁判或组织者：用户在**用户成绩管理 → 对局**行内改，积分按赛事规则重算——见[赛程、赛果与积分](/docs/evo-cup/organizers/manage-matches)',
   '找本场裁判或组织者：有权限的人在**用户成绩管理 → 对局**行内改，积分按赛事规则重算'],
  ['走申诉：组织者侧有申诉队列，你通过反馈中心或群里提——见[ELO 调整、判罚与申诉](/docs/evo-cup/organizers/elo-penalties)',
   '走申诉：组织者侧有申诉队列，你通过反馈中心或群里提'],
]);
// matches 末句单独删（含前导空行）
(function matchesTail() {
  const p = path.join(ROOT, 'docs/evo-cup/players/matches.mdx');
  let s = fs.readFileSync(p, 'utf8');
  const tail = '\n\n赛程怎么排、录分面板内部长什么样，组织者视角见[赛程、赛果与积分](/docs/evo-cup/organizers/manage-matches)。';
  if (s.includes(tail)) { s = s.replace(tail, ''); fs.writeFileSync(p, s); console.log('OK   matches tail'); }
  else { console.log('MISS matches tail'); fails++; }
})();
rep('docs/evo-cup/players/signup.mdx', [
  ['截止前换上场名单：队长在报名面板里重新提交即可；截止后归赛事组处理（见[报名审核](/docs/evo-cup/organizers/manage-signup)）；',
   '截止前换上场名单：队长在报名面板里重新提交即可；截止后归赛事组处理；'],
  ['玩家侧的按症状自查还有更多条目：[玩家 FAQ](/docs/evo-cup/faq/players)。组织者怎么审这批报名：[报名审核](/docs/evo-cup/organizers/manage-signup)。',
   '玩家侧的按症状自查还有更多条目：[玩家 FAQ](/docs/evo-cup/faq/players)。'],
]);
rep('docs/evo-cup/players/teams.mdx', [
  ['按症状自查的完整清单：[玩家 FAQ](/docs/evo-cup/faq/players)；队长侧的名单操作（替补顶上、取消资格）在[报名审核](/docs/evo-cup/organizers/manage-signup)。',
   '按症状自查的完整清单：[玩家 FAQ](/docs/evo-cup/faq/players)。'],
]);
rep('src/pages/index.js', [
  ['ELO 结算、段位与传奇数据统计、数据看板与档案，以及角色权限分明的管理后台。',
   'ELO 结算、段位与传奇数据统计、数据看板与个人档案。'],
]);

fs.writeFileSync(path.join(ROOT, 'docs/evo-cup/_category_.json'),
  JSON.stringify({label:'EVO CUP 社区',key:'evo-cup',position:3,link:{type:'generated-index',description:'玩家参赛指南与问题解决'}}, null, 2) + '\n');
fs.writeFileSync(path.join(ROOT, 'docs/evo-cup/faq/_category_.json'),
  JSON.stringify({label:'常见问题',key:'evo-cup-faq',position:3,link:{type:'generated-index',description:'玩家按症状自查'}}, null, 2) + '\n');
console.log('OK   category json x2');

fs.rmSync(path.join(ROOT, 'docs/evo-cup/organizers'), { recursive: true, force: true });
fs.rmSync(path.join(ROOT, 'docs/evo-cup/faq/staff.mdx'), { force: true });
console.log('DEL  organizers/ + faq/staff.mdx');
console.log(fails ? ('\n' + fails + ' MISS!') : '\n全部命中');
