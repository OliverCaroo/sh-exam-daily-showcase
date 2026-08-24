'use client';

import { useEffect, useMemo, useState } from 'react';

const runSteps = [
  { title: '检查任务状态', detail: '校验当天两份日报是否存在、正文是否完整。', result: '未发现完整日报，继续执行' },
  { title: '发现官方新增', detail: '检查上海招考热线、上海市教委与阳光高考。', result: '发现 8 条候选信息' },
  { title: '核验与筛选', detail: '检查来源、发布日期、上海适用范围与正文证据。', result: '保留 6 条，标记 2 条待复核' },
  { title: '去重与分类', detail: '与历史日报比对，并分入中考或高考。', result: '中考 4 条 · 高考 4 条' },
  { title: '生成结构化日报', detail: '编排今日要闻、政策变动、数据速览和来源链接。', result: '两份 Markdown 日报已生成' },
  { title: '完成安全演示', detail: '真实环境会等待人工审核，再写入 Obsidian 并通知飞书。', result: '演示完成 · 未连接任何真实系统' },
];

const reports = {
  high: {
    label: '高考日报', count: '4 条有效信息', headline: '2026 年录取考生纸质档案转递办法公布',
    source: '上海市教育考试院', date: '2026-08-07',
    summary: '录取考生原则上应在规定日期前办理纸质档案转递，具体时间以各区招考机构通知为准。',
    tags: ['录取流程', '官方来源', '高重要度'],
  },
  middle: {
    label: '中考日报', count: '4 条有效信息', headline: '2026 年秋季中小学教学用书目录印发',
    source: '上海市教育委员会', date: '2026-08-10',
    summary: '目录作为本市秋季中小学教学用书选用依据，明确教材选订、循环使用与费用管理要求。',
    tags: ['基础教育', '官方来源', '待相关性复核'],
  },
};

const capabilityRows = [
  ['官方政策采集', '仅接受政府、官媒、学校与高校官方来源'],
  ['时效与范围核验', '检查 30 天时效，并寻找上海适用证据'],
  ['中高考分类', '按考试、招生、志愿与录取相关性归类'],
  ['可追溯成稿', '每条摘要保留发布者、时间和原始链接'],
];

const boundaries = [
  '不预测政策走向或录取概率',
  '不把培训机构、自媒体或第三方转载作为正式来源',
  '不替代教育考试主管部门作权威解释',
  '来源冲突、分类不明或重复过高时交由人工处理',
];

export default function Home() {
  const [activeStep, setActiveStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const [reportKey, setReportKey] = useState<'high' | 'middle'>('high');
  const complete = activeStep >= runSteps.length;
  const progress = useMemo(() => activeStep < 0 ? 0 : Math.min(100, Math.round((activeStep / runSteps.length) * 100)), [activeStep]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      const nextStep = activeStep + 1;
      setActiveStep(nextStep);
      if (nextStep >= runSteps.length) setRunning(false);
    }, activeStep < 0 ? 250 : 720);
    return () => window.clearTimeout(timer);
  }, [activeStep, running]);

  const startDemo = () => { setActiveStep(-1); setRunning(true); };
  const report = reports[reportKey];

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="返回首页">
          <span className="brand-mark">SH</span>
          <span><strong>sh-exam-daily</strong><small>Agent public demo</small></span>
        </a>
        <nav aria-label="主导航">
          <a href="#demo">模拟体验</a><a href="#workflow">工作规范</a><a href="#boundary">能力边界</a>
        </nav>
        <a className="header-cta" href="#demo">体验 Agent</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" /><div className="hero-glow hero-glow-one" aria-hidden="true" /><div className="hero-glow hero-glow-two" aria-hidden="true" />
        <div className="hero-content">
          <div className="eyebrow"><span className="pulse-dot" />上海中高考政策日报 · 公开演示</div>
          <h1>把分散的官方政策，<span>变成每天可追溯的两份日报。</span></h1>
          <p className="hero-copy">自动发现上海升学政策，完成来源校验、时效筛选、去重与中高考分类。只整理事实，不解读、不推测、不编造。</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#demo">体验模拟运行 <span aria-hidden="true">→</span></a>
            <a className="button button-secondary" href="#workflow">查看工作规范</a>
          </div>
          <div className="trust-row" aria-label="核心特征"><span>官方来源优先</span><span>30 天时效校验</span><span>人工审核后落盘</span></div>
        </div>

        <aside className="hero-panel" aria-label="最近一次运行摘要">
          <div className="panel-topbar"><span className="window-dots"><i /><i /><i /></span><span>WORKBUDDY / HERMES AI</span><span className="secure-label">PRIVATE</span></div>
          <div className="run-proof">
            <div className="proof-status"><span className="success-icon">✓</span><div><small>最近一次运行</small><strong>任务成功完成</strong></div></div>
            <div className="proof-date">2026-08-24 · 上海</div>
            <div className="proof-metrics"><div><strong>2</strong><span>日报</span></div><div><strong>8</strong><span>有效信息</span></div><div><strong>3</strong><span>待复核</span></div></div>
            <div className="proof-log">
              <p><span>08:00:01</span> 读取运行规则与目标日期</p><p><span>08:00:12</span> 核验核心官方来源</p><p><span>08:03:46</span> 生成中考 / 高考日报</p><p className="log-success"><span>08:04:02</span> RUN COMPLETED</p>
            </div>
            <p className="proof-note">公开页仅展示脱敏运行摘要，不连接真实工作空间。</p>
          </div>
        </aside>
      </section>

      <section className="metric-strip" aria-label="效率数据">
        <div><strong>163</strong><span>分钟 / 原人工流程</span></div><div><strong>5–10</strong><span>分钟 / 现在人工审核</span></div><div><strong>94%+</strong><span>人工时间节省</span></div><div><strong>100%</strong><span>正式内容要求可追溯</span></div>
      </section>

      <section className="section demo-section" id="demo">
        <div className="section-heading split-heading"><div><span className="section-index">01 / INTERACTIVE DEMO</span><h2>体验一次安全的模拟运行</h2></div><p>所有演示数据均已预置在网页中。不会访问官网、知识库或飞书，也不会调用任何 Agent API。</p></div>
        <div className="demo-shell">
          <div className="demo-controls">
            <div className="demo-control-head"><div><small>演示任务</small><strong>上海中高考政策日报</strong></div><span className="demo-badge">静态沙盒</span></div>
            <div className="progress-track" aria-label={`模拟进度 ${progress}%`}><span style={{ width: `${progress}%` }} /></div>
            <ol className="step-list">
              {runSteps.map((step, index) => {
                const isDone = activeStep > index; const isActive = activeStep === index;
                return <li className={isDone ? 'done' : isActive ? 'active' : ''} key={step.title}><span className="step-number">{isDone ? '✓' : String(index + 1).padStart(2, '0')}</span><div><strong>{step.title}</strong><p>{isDone ? step.result : step.detail}</p></div></li>;
              })}
            </ol>
            <button className="button button-primary demo-button" onClick={startDemo} disabled={running}>{running ? '模拟运行中…' : complete ? '重新模拟一次' : '开始模拟运行'}</button>
          </div>

          <div className="report-preview" aria-live="polite">
            <div className="preview-bar"><span>OUTPUT PREVIEW</span><span className={complete ? 'preview-state complete' : 'preview-state'}>{complete ? '已生成' : running ? '处理中' : '等待运行'}</span></div>
            {!complete ? (
              <div className="preview-empty"><div className={running ? 'radar running' : 'radar'}><span /></div><strong>{running ? 'Agent 正在整理政策信息' : '点击左侧按钮开始演示'}</strong><p>{running ? '正在播放预设流程，不会连接任何外部服务。' : '你将看到完整处理步骤和脱敏后的日报样例。'}</p></div>
            ) : (
              <div className="report-card">
                <div className="report-tabs" role="tablist" aria-label="日报类型">
                  <button className={reportKey === 'high' ? 'selected' : ''} onClick={() => setReportKey('high')} role="tab" aria-selected={reportKey === 'high'}>高考日报</button>
                  <button className={reportKey === 'middle' ? 'selected' : ''} onClick={() => setReportKey('middle')} role="tab" aria-selected={reportKey === 'middle'}>中考日报</button>
                </div>
                <div className="report-meta"><span>上海 · 2026-08-24</span><span>{report.count}</span></div><h3>{report.label}</h3><div className="report-rule" /><small className="report-kicker">今日要闻 / 01</small><h4>{report.headline}</h4><p>{report.summary}</p>
                <dl><div><dt>发布单位</dt><dd>{report.source}</dd></div><div><dt>发布日期</dt><dd>{report.date}</dd></div></dl>
                <div className="tag-row">{report.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="report-disclaimer">演示内容为历史样例快照；政策信息请以主管部门最新发布为准。</div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section workflow-section" id="workflow">
        <div className="section-heading"><span className="section-index">02 / OPERATING STANDARD</span><h2>不是一次搜索，而是一套有边界的工作规范</h2><p>每条正式内容都必须经过来源、时间、范围和事实依据四重检查。</p></div>
        <div className="workflow-grid">
          <article className="workflow-main">
            <div className="workflow-route">{['定时触发', '官方采集', '核验筛选', '去重分类', '人工审核', '日报落盘'].map((item, index) => <div className="route-node" key={item}><span>{String(index + 1).padStart(2, '0')}</span><strong>{item}</strong>{index < 5 && <i aria-hidden="true">→</i>}</div>)}</div>
            <div className="source-card"><div><small>核心官方来源</small><strong>上海招考热线</strong><span>shmeea.edu.cn</span></div><div><small>核心官方来源</small><strong>上海市教育委员会</strong><span>edu.sh.gov.cn</span></div><div><small>国家级参考入口</small><strong>阳光高考</strong><span>gaokao.chsi.com.cn</span></div></div>
          </article>
          <aside className="rule-stack"><div><span>01</span><p><strong>只采集原始官方信息</strong>第三方转载不作为正式来源。</p></div><div><span>02</span><p><strong>发布日期在最近 30 天内</strong>无发布日期的内容排除。</p></div><div><span>03</span><p><strong>必须实际影响上海考生</strong>仅把上海作为背景时排除。</p></div><div><span>04</span><p><strong>不添加主观解读</strong>政策解读只摘录官方解释。</p></div></aside>
        </div>
      </section>

      <section className="section capability-section" id="boundary">
        <div className="section-heading split-heading"><div><span className="section-index">03 / CAPABILITY &amp; BOUNDARY</span><h2>能力清楚，边界更清楚</h2></div><p>Agent 负责重复且可验证的工作；模糊、冲突和高风险判断始终留给人。</p></div>
        <div className="capability-grid">
          <article className="capability-card can-do"><div className="card-label"><span>✓</span>它能做什么</div>{capabilityRows.map(([title, detail]) => <div className="capability-row" key={title}><strong>{title}</strong><p>{detail}</p></div>)}</article>
          <article className="capability-card cannot-do"><div className="card-label"><span>×</span>它不会做什么</div><ul>{boundaries.map((item) => <li key={item}>{item}</li>)}</ul><div className="human-gate"><span>HUMAN GATE</span><strong>正式保存前审核“今日要闻”</strong><p>自动校验通过不等于可以跳过人工复核。</p></div></article>
        </div>
      </section>

      <section className="section architecture-section">
        <div className="architecture-copy"><span className="section-index">04 / PRIVATE ARCHITECTURE</span><h2>公开的是体验，不是权限</h2><p>正式 Agent 当前运行在 WorkBuddy + Hermes AI，可切换至 Codex。公开页面与真实运行链路物理隔离，仅展示预置样例。</p><div className="privacy-points"><span>无 API Key</span><span>无账号登录</span><span>无数据上传</span><span>无访客调用</span></div></div>
        <div className="architecture-map" aria-label="系统架构示意"><div className="public-node"><small>PUBLIC</small><strong>这个展示网站</strong><span>静态内容 · 本地模拟</span></div><div className="air-gap"><span>完全断开</span></div><div className="private-map"><small>PRIVATE WORKSPACE</small><div><span>WorkBuddy</span><i>+</i><span>Hermes AI</span></div><b>↓</b><div><span>Obsidian</span><i>+</i><span>飞书 connector</span></div><p>可选运行平台：Codex</p></div></div>
      </section>

      <section className="closing-section"><span className="section-index">SH-EXAM-DAILY / V1.0</span><h2>事实先于判断，证据先于结论。</h2><p>这是一个公开演示站。它不能执行真实任务，也不会读取、保存或发送你的任何数据。</p><a className="button button-light" href="#demo">再次体验模拟运行 ↑</a></section>
      <footer><div><strong>sh-exam-daily</strong><span>上海中高考政策日报 Agent</span></div><p>演示数据更新于 2026-08-24 · 政策信息请以官方最新发布为准</p></footer>
    </main>
  );
}
