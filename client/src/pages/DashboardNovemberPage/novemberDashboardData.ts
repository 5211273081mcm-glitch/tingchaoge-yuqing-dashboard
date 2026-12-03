import type { LucideIcon } from 'lucide-react';
import {
  AlertTriangle,
  Flame,
  Siren,
  Megaphone,
  Video,
  Users,
  ShieldAlert,
  Eye,
  Swords,
  HeartCrack,
  Scale,
  UserX,
  Mic,
} from 'lucide-react';

export const colors = {
  bg: '#0d0d12',
  surface: '#16161e',
  header: '#1f1f2a',
  text: '#e2e8f0',
  textMuted: '#64748b',
  accent: '#f97316',
  border: '#2a2a35',
  secondary: '#3b82f6',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#eab308',
  buttonBg: '#252530',
  buttonHover: '#303040',
};

export interface TimelineEvent {
  id: string;
  date: string;
  phase: string;
  content: string;
}

export interface EventModule {
  id: string;
  type: string;
  title: string;
  icon: LucideIcon;
  color: string;
  events: TimelineEvent[];
}

export interface CoreEvent {
  id: string;
  type: string;
  labelColor: string;
  title: string;
  icon: LucideIcon;
  riskLevel: string;
  summary: string;
  timeline: string[];
  nodes: string[];
  focus: string[];
  handling: string[];
  current: string;
  conclusion: string;
}

// KPI：0+1+75+5 = 81
export const kpiData = [
  { label: '风险事件', value: 81, color: colors.accent, icon: AlertTriangle },
  { label: '舆情事件', value: 0, color: colors.danger, icon: Flame },
  { label: '危险信号', value: 1, color: colors.warning, icon: Siren },
  { label: '吐槽主播', value: 75, color: colors.danger, icon: Megaphone },
  { label: '体验作为', value: 5, color: colors.secondary, icon: Video },
];

const danger1: EventModule = {
  id: 'danger1',
  type: '危险信号（一）',
  title: '《声藏不露》拾伍/黑夜连麦跨圈投诉',
  icon: Mic,
  color: colors.warning,
  events: [
    { id: 'd1a', date: '11/24晚', phase: '赛时连麦', content: '半决赛期间T.拾伍、T.黑夜等被指连麦贬损评委“一条小团团”、嘲讽关联主播“螺蛳粉”' },
    { id: 'd1b', date: '11/25凌晨', phase: '超话扩散', content: '团粉搬运录屏至微博超话，翻出“吸流”评论；大秘书累计投诉250余条' },
    { id: 'd1c', date: '11/25中午', phase: '破圈点名', content: '娱乐博主连续搬运，圈外点名听潮阁大秘书与公会约束责任' },
    { id: 'd1d', date: '11/25–28', phase: '追责分歧', content: '团粉内部出现上麦道歉与避嫌忌口分歧，争议由个人言行扩至公会跨圈合作风险' },
  ],
};

const tucao1: EventModule = {
  id: 'tucao1',
  type: '吐槽主播（一）',
  title: '「T.容错」跨圈准入：伽罗王旧身份争议',
  icon: UserX,
  color: colors.accent,
  events: [
    { id: 't1a', date: '2022/6', phase: '隐退交代', content: '前斗鱼主播伽罗王因恋情及房管暧昧争议道歉，声明选择隐退并表态向粉丝退款' },
    { id: 't1b', date: '11月中下旬', phase: '新名开播', content: '容错以听潮阁新生营身份开展个播，抖音已有粉丝视频与录屏收录' },
    { id: 't1c', date: '11/30', phase: '旧身份指认', content: '微博超话将容错与伽罗王关联，追问退款兑现与入营披露' },
    { id: 't1d', date: '12/1', phase: '回应落差', content: '开播回应未能充分化解疑问；争点转向新生营准入与历史承诺核验' },
  ],
};

const tucao2: EventModule = {
  id: 'tucao2',
  type: '吐槽主播（二）',
  title: '「T.九叔&T.哈哈」旧怨升级波及厅档',
  icon: HeartCrack,
  color: colors.accent,
  events: [
    { id: 't2a', date: '11月上旬', phase: 'AI丑化', content: 'T.九叔AI丑化T.哈哈引发粉丝争议至网暴及冲厅举报' },
    { id: 't2b', date: '11月上旬', phase: '关联卷入', content: 'T.瓶盖、T.梓洺随之卷入，旧怨波及其他主播和厅档' },
  ],
};

const tucao3: EventModule = {
  id: 'tucao3',
  type: '吐槽主播（三）',
  title: '「T.耶律&T.鹿卡」粉群冲突引举报',
  icon: Users,
  color: colors.accent,
  events: [
    { id: 't3a', date: '11月上旬', phase: '粉丝冲突', content: '双方粉丝冲突引发辱骂及网暴举报' },
    { id: 't3b', date: '11月', phase: '清退处罚', content: 'T.耶律方涉事粉丝被清退、管理受罚' },
  ],
};

const tucao4: EventModule = {
  id: 'tucao4',
  type: '吐槽主播（四）',
  title: '「T.木木墩&T.燚」恋情传闻',
  icon: ShieldAlert,
  color: colors.accent,
  events: [
    { id: 't4a', date: '11月', phase: '网传记录', content: '网传聊天记录引发恋爱传闻，禁恋规则执行及T.燚单身人设受质疑' },
    { id: 't4b', date: '11月', phase: '澄清压力', content: '需区分可核实行为与传闻，避免把澄清压力转给当事一方' },
  ],
};

const tucao5: EventModule = {
  id: 'tucao5',
  type: '吐槽主播（五）',
  title: '外部账号「沈少」冒用梦响营盗用音/换脸',
  icon: Eye,
  color: colors.accent,
  events: [
    { id: 't5a', date: '11月中', phase: '密集投诉', content: '被投诉盗用多家主播音频及AI换脸' },
    { id: 't5b', date: '11月', phase: '外部核实', content: '已核实为外部账号，冒用梦响营标识' },
  ],
};

const tiyan1: EventModule = {
  id: 'tiyan1',
  type: '体验作为（一）',
  title: '公司诉灏淼名誉权案撤诉争议',
  icon: Scale,
  color: colors.secondary,
  events: [
    { id: 'ty1a', date: '11月中', phase: '撤诉追问', content: '公司撤回对灏淼的名誉权诉讼引发姜添粉丝追问' },
    { id: 'ty1b', date: '11月', phase: '程序性回应', content: '已作“程序性调整并将继续依法维权”说明；重心转至明年初姜添本人对灏淼诉讼' },
  ],
};

export const allEventModules: EventModule[] = [
  danger1,
  tucao1,
  tucao2,
  tucao3,
  tucao4,
  tucao5,
  tiyan1,
];

export const coreEventsData: CoreEvent[] = [
  {
    id: 'event1',
    type: '危险信号（一）',
    labelColor: colors.warning,
    title: '《声藏不露》拾伍/黑夜连麦跨圈投诉',
    icon: Mic,
    riskLevel: '⚠ 危险信号（跨圈合作 · 公会点名）',
    summary:
      '「《声藏不露》赛期，T.拾伍、T.黑夜等赛时连麦贬损评委“一条小团团担任”、嘲讽关联主播引发跨圈投诉」。11月24日晚，抖音《声藏不露》半决赛期间，T.拾伍、T.黑夜等被投诉在连麦中贬损评委“一条小团团”、嘲讽与其同场做节目的主播“螺蛳粉”。团粉将相关录屏截图搬运至微博超话，质疑听潮阁主播一边借赛事获得曝光，一边贬低带来关注的嘉宾。次日，微博娱乐博主接连搬运，部分用户点名听潮阁大秘书要求处理，争议由赛时言论扩大至公会如何约束旗下主播。',
    timeline: [
      '1. 赛时连麦遭投诉:11月24日晚,一条小团团担任《声藏不露》半决赛评委。围绕当晚的主播连麦,投诉点名T.拾伍、T.黑夜等人,指连麦中有人贬损团团、嘲讽她旗下的主播“螺蛳粉”。录屏传开后,团粉反应最强烈的是两层意思:一是质疑团团打分不公,二是说她不懂音乐。在团粉看来,前者还可以讨论具体哪一分打得不合适,后者却是在否定她坐在评委席上的资格。',
      '2. “吸流”评论被翻出。团粉随后在微博超话贴出评论截图:有观众见团团的粉丝进入直播间,便催主播“抓紧唱歌”,也有人直言“吸点粉走吧”。团粉将这些留言与连麦录屏放在一起,认为相关主播一边受益于团团带来的曝光,一边又不尊重她。',
      '3. 追责方式现分歧:25日凌晨起至28日,大秘书侧累计收到投诉250余条,诉求集中在向团团及螺蛳粉道歉、说明对涉事主播的处理结果。对于如何道歉,有人主张直接去拾伍直播间讨说法,也有人担心越是公开追究,越会给相关主播带去观众。',
      '4. 破圈后公会被点名:25日中午,微博娱乐博主“网红圈的二三事”连续发了两帖。第一帖搬运团粉发布的连麦相关视频及配图,第二帖又把另一条抖音视频下的评论一并带出。有人直接@T.赵太阳和@听潮阁大秘书,讽刺公会下次不如自己办赛、给几人并列冠军。圈外读者看到的已不只是几名主播说了什么,还包括粉丝为何点名听潮阁、要求公会管一管。',
      '5. 团粉追问最初言论:25日下午,此前还担心追责会给对方送流量的一名团粉再次发帖,把不满说得很具体:在她看来,对方解释的是后来为什么与弹幕争起来,她要追问的却是最初为什么那样评价团团。因此,她仍主张处罚相关主播,同时明确不希望团团亲自出面。',
      '6. 后续连麦避嫌之争:超话里先有人用“喜提忌口”表达态度,随后便有团粉提醒:团团没有点名,大家不要自行认定她以后不跟谁来往,更不要在她下次连麦时带头刷“忌口”。讨论至此从要求涉事主播为当晚言论负责,转到了团粉内部的一个分歧:粉丝可以表达不满,但要不要替团团决定今后跟谁互动。',
    ],
    nodes: ['11/24晚 赛时连麦', '11/25 超话扩散', '11/25中午 破圈点名', '11/25–28 追责分歧'],
    focus: [
      '赛时点评嘉宾与选手的表达分寸',
      '一边借曝光一边贬低嘉宾的观感',
      '外部粉群点名公会约束责任',
      '上麦道歉与“忌口”避嫌的内部分歧',
    ],
    handling: [
      '大秘书侧累计接收投诉250余条并跟进诉求',
      '需核对完整录屏，区分主播原话与观众弹幕后再回应',
    ],
    current: '争议由个人言行扩至公会跨圈合作；外部粉群反感可能延续到下一次同场。',
    conclusion:
      '本次争议的核心，是团粉认为，团团为跨圈赛事带来了观众，却没有从部分听潮阁主播那里得到对合作嘉宾应有的尊重。因此，粉丝既要求追责，又反对上麦道歉：他们要的是涉事方正面回应言论，而不愿让团团再为这场争议提供曝光。对听潮阁而言，风险在于，多名主播以同一公会身份卷入后，外部粉群会把对几个人的反感带到下一次同场，原本针对个人言行的投诉，便可能影响其他主播的跨圈合作。',
  },
  {
    id: 'event2',
    type: '吐槽主播（一）',
    labelColor: colors.accent,
    title: 'T.容错「跨圈准入」旧身份争议',
    icon: UserX,
    riskLevel: '🔥 吐槽主播（跨平台准入 · 历史承诺）',
    summary:
      '「新生营T.容错被指为退网主播“伽罗王”，四年前的隐退表态再引争议」。11月30日晚，微博“抖音语音厅吐槽园”超话有用户发帖，将听潮阁主播T.容错与四年前宣布退网的斗鱼主播伽罗王联系起来。此前，容错已用新名开展个播，抖音上也有粉丝为他制作视频。旧事被翻出，关键在于：伽罗王当年是在恋情及与房管暧昧的争议中，以“选择隐退”向观众作交代；四年后，当这个名字与听潮阁新人并列出现，个人能否重新开播，就与他当年的道歉是否还算数联系在了一起。',
    timeline: [
      '1. 恋情争议曝光。2022年6月,斗鱼主播小丸子称,自己在直播期间收到观众提供的材料,随后向当时的恋人伽罗王追问他与房管的关系。两人此前未公开的恋情,以及伽罗王在交往期间与房管暧昧一事,由此进入公众视野。',
      '2. 道歉宣布隐退。同年同月29日,伽罗王在署名说明中承认与房管暧昧,向当事人和粉丝道歉,结尾写下“也在此选择隐退”。他随后在YY语音中道歉,并表示会向粉丝退款。退网和退款,成为当时观众记住的两项交代。',
      '3. 退网引发围观。伽罗王宣布退网时,相关消息刷进同平台主播拖米的直播间,几名主播暂停游戏,一同收听道歉。这段旧事因而留下了一批亲历者,也解释了四年后发帖人为何特意提到“拖米马场”:仅凭这个线索,熟悉当年直播的观众就能想起是哪件事。',
      '4. 以新名开播。今年11月,容错以听潮阁新生营主播身份开展个播。11月21日,已有粉丝在抖音发布视频并@“T.容错🍃”,评论区有人提到专门为他做了相册;随后,录屏组也收录了他11月23日至24日的个播。旧事重提之前,一批新观众已经通过“T.容错”认识了他。',
      '5. 旧身份被指认。11月30日晚,微博用户“稚鱼ovo-”在语音厅超话直接点出“容错”和“伽罗王”两个名字,配图回顾当年的感情争议和退网经过,帖子引来百余条评论。随着旧身份被带入听潮阁圈层,争议也有了现实落点:当年以隐退回应风波,如今已换名开播;当时提到的退款,后来是否兑现。',
      '6. 复播回应落差。12月1日开播前,团队已提供回应话术,并与容错沟通表达方向。容错更倾向按自己的判断回应,对部分建议接受度有限;最终虽如期开播,但按团队复盘,这次回应未能达到把旧事讲清、减少后续争议的预期。',
    ],
    nodes: ['2022/6 隐退交代', '11月 新名开播', '11/30 旧身份指认', '12/1 回应落差'],
    focus: [
      '四年前退款承诺是否兑现',
      '入营时是否披露相关争议',
      '换名复播与隐退交代是否落空',
      '公会招募审核与用人标准',
    ],
    handling: [
      '12/1开播前团队提供回应话术并沟通表达方向',
      '建议先核清退款履行、入营申报及招募审核记录，再确定对外说明',
    ],
    current: '容错仍在新生营，12/1回应未能充分化解疑问；争点转向新生营准入与历史承诺核验。',
    conclusion:
      '伽罗王当年以隐退和退款表态回应观众的失望，如今希望以“T.容错”的新人身份重新积累信任。即便当年的声明没有承诺终身退网，只要退款是否兑现、旧事如何收尾仍有疑问，换名复播就容易被理解为当初的交代落了空。“T.”前缀让这份追问从主播延伸到听潮阁：容错入营时是否如实披露了过往，公会掌握了哪些情况，又依据什么标准接纳他。容错目前仍在新生营，个人声量有限，但旧事影响较大，12月1日的开播回应也未能充分化解疑问。对公会而言，当下最重要的是核清退款履行情况、入营申报及招募审核记录，而非围绕“隐退是否等于永久退网”作解释。',
  },
];

export const departmentRisks = [
  {
    name: '事业一部',
    events: 1,
    status: '关注',
    description: 'T.燚、木木墩恋情传闻引争议。重点是区分可核实行为与传闻，避免把澄清压力转给当事一方。',
  },
  {
    name: '事业二部',
    events: 4,
    status: '高风险',
    description:
      'T.拾伍、黑夜连麦被指贬损评委；T.九叔被指用AI丑化T.哈哈；T.容错被指为退网主播“伽罗王”；T.耶律、鹿卡粉丝冲突引举报。七项重点事项中本部门涉及4项。',
  },
  {
    name: '公司',
    events: 2,
    status: '关注',
    description:
      '沈少冒用梦响营标识盗用各家主播音/换脸（已核实为外部账号）；公司诉灏淼名誉权案撤诉争议。下月重点：姜添个人名誉权案庭前准备，以及招募复盘、把旧争议查在首播前。',
  },
];

export const topProblems = [
  { tag: '破圈传播', color: colors.warning, content: '《声藏不露》半决赛，T.拾伍、T.黑夜等赛时连麦被指贬损评委，引发跨圈投诉' },
  { tag: '旧怨升级', color: colors.accent, content: 'T.九叔AI丑化T.哈哈引发粉丝争议至网暴及冲厅举报，T.瓶盖、T.梓洺随之卷入' },
  { tag: '外部侵权', color: colors.accent, content: 'T.沈少被密集投诉盗用多家主播音频及AI换脸（已核实为外部账号，冒用梦响营标识）' },
  { tag: '跨圈准入', color: colors.accent, content: '新生营T.容错被指为前斗鱼退网主播“伽罗王”，四年前的隐退表态再引争议' },
  { tag: '主播恋情', color: colors.accent, content: '网传聊天记录引发T.木木墩与T.燚恋爱传闻，禁恋规则执行及单身人设受质疑' },
  { tag: '粉圈争议', color: colors.accent, content: 'T.耶律、T.鹿卡粉丝冲突引发辱骂及网暴举报，耶律方涉事粉丝被清退、管理受罚' },
  { tag: '诉讼推进', color: colors.secondary, content: '公司撤回对灏淼的名誉权诉讼引发姜添粉丝追问，已作程序性调整并将继续依法维权回应' },
];

export const tasks = [
  {
    label: '赛前分寸',
    labelColor: colors.accent,
    meaning: '表达边界',
    content: '跨圈赛事前讲清点评赛果、评价嘉宾的分寸；有争议先核对完整录屏，区分主播原话与弹幕。跨平台新人核对原账号、公开承诺及履行凭证；容错事先查清退款与入营申报。',
  },
  {
    label: '搭档边界',
    labelColor: colors.warning,
    meaning: '关系治理',
    content: '合体、解绑或恢复互动前约定公开表达边界，避免私聊截图、AI恶搞或影射同事。辱骂、冲厅按具体行为处置；赛时回馈事先讲明，避免粉丝把消费当作表态条件。',
  },
  {
    label: '投诉反馈',
    labelColor: colors.danger,
    meaning: '处置可见',
    content: '大/小秘书按核实情况说明投诉是否成立、证据是否不足及已采取措施；尚无结论则约定下次反馈时间。不宜反复只答“已转交/静默不回复”；年度前复查多厅重复投诉与曾缓行事。',
  },
  {
    label: '诉讼重心',
    labelColor: colors.success,
    meaning: '法务跟进',
    content: '公司撤诉后倾斜姜添对灏淼个人诉讼：尽早选定出庭律师，逐条备证、补齐薄弱材料，庭前模拟对方抗辩；沈少冒用标识按日常品牌版权事项另行跟进。',
  },
];
