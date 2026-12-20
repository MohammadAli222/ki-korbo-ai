import { useState } from 'react'
import { Brain, BriefcaseBusiness, Wallet, Heart, GraduationCap, ShoppingBag, ArrowRight, ShieldCheck, Sparkles, RotateCcw } from 'lucide-react'
import { API_BASE_URL } from './config'

type Option = { title: string; summary: string; pros: string[]; cons: string[]; risks: string[] }
type Analysis = { problem_summary: string; options: Option[]; recommendation: string; action_plan: string[]; caution: string }

const examples = [
  'আমার বেতন ১৫ হাজার টাকা। চাকরি রেখে ছোট ব্যবসা শুরু করব, নাকি চাকরি ছেড়ে দেব?',
  'আমার কাছে ২৫ হাজার টাকা আছে। একটা নতুন ফোন কিনব নাকি টাকা সঞ্চয় করব?',
  'আমি নতুন একটা দক্ষতা শিখে ভালো চাকরি পেতে চাই। কোথা থেকে শুরু করব?',
  'বিয়ের সিদ্ধান্ত নিতে দ্বিধায় আছি। কোন বিষয়গুলো আগে ভেবে দেখা উচিত?'
]
const categories = [
  { name: 'চাকরি ও ক্যারিয়ার', icon: BriefcaseBusiness, prompt: examples[0] },
  { name: 'টাকা ও সঞ্চয়', icon: Wallet, prompt: examples[1] },
  { name: 'সম্পর্ক ও বিয়ে', icon: Heart, prompt: examples[3] },
  { name: 'পড়াশোনা ও দক্ষতা', icon: GraduationCap, prompt: examples[2] },
  { name: 'ব্যবসা ও আয়', icon: Sparkles, prompt: 'কম পুঁজিতে কীভাবে ছোট ব্যবসা শুরু করতে পারি?' },
  { name: 'কেনাকাটা', icon: ShoppingBag, prompt: examples[1] }
]

export default function App() {
  const [problem, setProblem] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<Analysis | null>(null)

  async function analyze() {
    const text = problem.trim()
    if (text.length < 12) {
      setError('আপনার সমস্যাটি আরেকটু বিস্তারিত লিখুন (কমপক্ষে ১২ অক্ষর)।')
      return
    }
    if (text.length > 3000) {
      setError('লেখাটি ৩,০০০ অক্ষরের মধ্যে রাখুন।')
      return
    }
    if (API_BASE_URL.includes('YOUR-WORKER-NAME')) {
      setError('ওয়েবসাইটের ব্যাকএন্ড URL এখনো সেট করা হয়নি। README_BN.md-তে নির্দেশনা দেখুন।')
      return
    }
    setBusy(true); setError(''); setResult(null)
    try {
      const res = await fetch(`${API_BASE_URL}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problem: text })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'বিশ্লেষণ করা যায়নি। আবার চেষ্টা করুন।')
      setResult(data as Analysis)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'সংযোগে সমস্যা হয়েছে। আবার চেষ্টা করুন।')
    } finally { setBusy(false) }
  }

  return <div className="app">
    <header className="topbar">
      <a className="brand" href="#"><span className="brandmark"><Brain size={22}/></span><span>কী করবো?<small>সিদ্ধান্ত নিতে সহজ সহায়তা</small></span></a>
      <span className="secure"><ShieldCheck size={15}/> সহজ, ব্যক্তিগত, সহায়ক</span>
    </header>

    <main>
      <section className="hero">
        <div className="eyebrow"><Sparkles size={16}/> আপনার সিদ্ধান্তের সঙ্গী</div>
        <h1>সিদ্ধান্ত নিতে<br/><em>দ্বিধায় আছেন?</em></h1>
        <p>আপনার সমস্যাটা সহজ বাংলায় লিখুন। সম্ভাব্য পথ, সুবিধা-অসুবিধা ও পরবর্তী করণীয় বুঝতে সাহায্য পাবেন।</p>
      </section>

      <section className="composer">
        <label htmlFor="problem">আপনার সমস্যাটা কী?</label>
        <textarea id="problem" value={problem} onChange={e => setProblem(e.target.value)} placeholder="যেমন: আমার বেতন ১৫ হাজার টাকা। চাকরি রেখে ব্যবসা শুরু করব, নাকি চাকরি ছেড়ে দেব?" maxLength={3000}/>
        <div className="compose-bottom"><span>{problem.length}/৩০০০ অক্ষর</span><button onClick={analyze} disabled={busy}><span>{busy ? 'বিশ্লেষণ হচ্ছে…' : 'আমার সিদ্ধান্ত বিশ্লেষণ করুন'}</span><ArrowRight size={18}/></button></div>
        {error && <div className="error">{error}</div>}
        {busy && <div className="loading"><span className="pulse"/> আপনার পরিস্থিতি বুঝে সম্ভাব্য পথ তৈরি করা হচ্ছে…</div>}
      </section>

      {!result && <section className="examples">
        <h2>কী নিয়ে ভাবছেন?</h2><p>নিচের উদাহরণে চাপ দিলে সেটি লেখার ঘরে চলে আসবে।</p>
        <div className="category-grid">
          {categories.map(({name, icon: Icon, prompt}) => <button className="category" key={name} onClick={() => {setProblem(prompt); setError('')}}><span className="cat-icon"><Icon size={20}/></span><span>{name}</span><ArrowRight size={16} className="cat-arrow"/></button>)}
        </div>
        <div className="sample-list"><b>উদাহরণ প্রশ্ন</b>{examples.map((ex,i)=><button key={i} onClick={()=>setProblem(ex)}>{ex}<ArrowRight size={15}/></button>)}</div>
      </section>}

      {result && <section className="results">
        <div className="result-head"><div><div className="eyebrow"><Sparkles size={15}/> আপনার বিশ্লেষণ</div><h2>সম্ভাব্য সিদ্ধান্তের পথ</h2></div><button className="reset" onClick={()=>{setResult(null);setProblem('')}}><RotateCcw size={16}/> নতুন প্রশ্ন</button></div>
        <div className="summary"><b>আপনার সমস্যা</b><p>{result.problem_summary}</p></div>
        <div className="options">{result.options?.map((o,i)=><article className="option" key={i}><div className="option-num">পথ {i+1}</div><h3>{o.title}</h3><p>{o.summary}</p><div className="two-col"><div><b className="good">সুবিধা</b><ul>{o.pros?.map((x,j)=><li key={j}>{x}</li>)}</ul></div><div><b className="bad">অসুবিধা</b><ul>{o.cons?.map((x,j)=><li key={j}>{x}</li>)}</ul></div></div><div className="risk"><b>ঝুঁকি খেয়াল রাখুন</b><ul>{o.risks?.map((x,j)=><li key={j}>{x}</li>)}</ul></div></article>)}</div>
        <article className="recommend"><div className="eyebrow"><Brain size={15}/> বিবেচনাযোগ্য পরামর্শ</div><p>{result.recommendation}</p></article>
        <article className="plan"><h3>পরবর্তী করণীয়</h3><ol>{result.action_plan?.map((x,i)=><li key={i}>{x}</li>)}</ol></article>
        <p className="caution">{result.caution}</p>
      </section>}

      <section className="trust"><ShieldCheck size={20}/><div><b>আপনার সিদ্ধান্ত, আপনারই</b><p>এটি সহায়ক বিশ্লেষণ, নিশ্চিত ভবিষ্যদ্বাণী নয়। গুরুত্বপূর্ণ সিদ্ধান্ত নেওয়ার আগে বাস্তব তথ্য ও প্রয়োজনে বিশেষজ্ঞের পরামর্শ নিন।</p></div></section>
    </main>
    <footer><b>কী করবো?</b><span>ভাবুন পরিষ্কারভাবে, সিদ্ধান্ত নিন বুঝে।</span><small>© {new Date().getFullYear()} কী করবো? · AI সহায়তা</small></footer>
  </div>
}
