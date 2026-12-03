import { useSettings } from '../context/Settings'

export default function StudyRoom() {
  const { tr } = useSettings()
  return (
    <article id="study-room" className="pg on">

      <div className="ph">
        <div className="w">
          <div>
            <p className="tag" style={{ color: 'var(--g)' }}>UX CASE STUDY · 2026</p>
            <h1>{tr("Library Reservation Redesign")}</h1>
            <p className="lead">
              {tr("Maybe you’ll agree that booking a study room shouldn’t feel like a maze. At the University of Utah, sometimes it does. While it’s been around for years, the library’s room reservation system is confusing, tedious and not very accessible.")}
              <br></br><br></br>
              {tr("This project is a redesign aimed at making reservations simpler, clearer, and usable for everyone.")}
            </p>
          </div>
          <div className="phone" role="img" aria-label="Prototype screen with a selected room and its timeline"><b>Today ‹ ›</b><div className="rm"><b style={{ fontSize: 12 }}>Room 2110 · 4 people</b>Free later today</div>
            <div className="rm sel">
              <b style={{ fontSize: 12 }}>Room 2114 · 6 people</b>
              <div className="tlb">
                <span className="bk"><i>9</i>Bkd</span><span className="bk"><i>10</i>Bkd</span><span className="fr"><i>11</i>Free</span><span className="fr"><i>12</i>Free</span><span className="fr"><i>1</i>Free</span><span className="bk"><i>2</i>Bkd</span><span className="fr"><i>3</i>Free</span><span className="fr"><i>4</i>Free</span></div></div><div className="rm">Room 2118 · 8 people</div></div></div>
      </div>
      <section className="sec">
        <div className="w"><p className="lbl">Walk into the library at the University of Utah on almost any given day and it's packed: students cramming during exam season, student organizations holding meetings, faculty and staff running conferences.</p>
<br></br>
          <p className="lbl">Yet, reserving a room or a study space remains a chore.</p>
<br></br>
          <p className="lbl">Hundreds of people rely on it daily, but the process often feels more frustrating than it should be. A system that’s central to daily life shouldn’t get in the way of it.</p>
        </div>
      </section>
      <section className="sec deep">
        <div className="w sp">
          <h2 className="lbl">{tr("What I found")}</h2>
          <div className="items">
            <div><b>01 · Too many steps</b>A separate portal and a second login.</div><div><b>02 · Scrolling overload</b>A week of every room in one giant table.</div><div><b>03 · Late feedback</b>Errors only after you hit submit.</div><div><b>04 · Painful on mobile</b>Not responsive, tiny tap targets.</div><div><b>05 · Hard to access</b>Faint focus, unreachable dropdowns, sideways scroll at 200% zoom.</div></div></div></section>
      <section className="gband band2">
        <div className="w">
          <p className="wide">{tr("The timeline was never the problem. Showing all of it at once was.")}</p>
          <div className="tlw" role="img" aria-label="Timeline of booked and free hours">
            <span className="k"><i>9</i>Booked</span><span className="k"><i>10</i>Booked</span><span><i>11</i>Free</span><span><i>12</i>Free</span><span><i>1</i>Free</span><span className="k"><i>2</i>Booked</span><span><i>3</i>Free</span><span><i>4</i>Free</span>
          </div>
          <p style={{ marginTop: 24, maxWidth: '56ch' }}>
            Scoped to one room and one day, it works at a glance. Testing showed my first version hid the hours in a thin header, so the labels now sit on the blocks, with words so it never relies on color alone.
          </p>
        </div>
      </section>
      <section className="sec">
        <div className="w">
          <div className="ba2">
            <div>
              <span className="big-n">8</span>
              <p>steps in the live system</p>
            </div>
            <div>
              <span className="big-n">5</span>
              <p>steps in my redesign</p>
            </div>
          </div>
          <p style={{ fontSize: 14, color: '#4c6354', marginTop: 24 }}>
            Counted from the flows, not measured speed. Tested with 4 people, think-aloud.
          </p>
        </div>
      </section>
      <section className="sec" style={{ background: '#e4dcff' }}>
        <div className="w sp">
          <h2 className="lbl">{tr("Next")}</h2>
          <p style={{ fontSize: 'clamp(20px,2.4vw,28px)', lineHeight: '1.5' }}>
            A real screen reader test, the one check I haven’t done, and testing during finals week. Biggest lesson: the improvement came from cutting things, not polishing.
          </p>
        </div>
      </section>

    </article>
  )
}
