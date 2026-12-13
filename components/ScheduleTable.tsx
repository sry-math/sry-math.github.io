import styles from "../app/page.module.css";

interface Cell {
    main: string;
    sub?: string;
    rowSpan?: number;
}

const HEAD = ["구분", "월", "화", "수", "목", "금", "토", "일"];

const empty = { main: "" };
const ROWS: { time: string; cells: Cell[] }[] = [
    {
        time: "09:00",
        cells: [empty, empty, empty, empty, empty, { main: "고3", rowSpan: 5 }, empty],
    },
    {
        time: "10:00",
        cells: [
            { main: "공통수학2 특강", sub: "겨울방학", rowSpan: 7 },
            { main: "미적분2 특강", sub: "겨울방학", rowSpan: 7 },
            { main: "기하 특강", sub: "겨울방학", rowSpan: 7 },
            { main: "미적분2 특강", sub: "겨울방학", rowSpan: 7 },
            { main: "공통수학2 특강", sub: "겨울방학", rowSpan: 7 },
            { main: "확률과통계", sub: "겨울방학", rowSpan: 3 },
        ],
    },
    { time: "11:00", cells: [] },
    { time: "12:00", cells: [] },
    { time: "13:00", cells: [{ main: "강사 클리닉", rowSpan: 5 }] },
    { time: "14:00", cells: [{ main: "강사 클리닉", rowSpan: 9 }] },
    { time: "15:00", cells: [] },
    { time: "16:00", cells: [] },
    {
        time: "17:00",
        cells: [
            { main: "고2S", rowSpan: 6 },
            { main: "고1A", rowSpan: 6 },
            { main: "고3", rowSpan: 6 },
            { main: "고1A", rowSpan: 6 },
            { main: "고2S", rowSpan: 6 },
        ],
    },
    { time: "18:00", cells: [empty] },
    { time: "19:00", cells: [empty] },
    { time: "20:00", cells: [empty] },
    { time: "21:00", cells: [empty] },
    { time: "22:00", cells: [empty] },
];

export const ScheduleTable = () => {
    return (
        <div className={styles.scheduleWrap} role="region" aria-label="겨울학기 수업 시간표" tabIndex={0}>
            <table className={styles.scheduleTable}>
                <thead>
                    <tr>
                        {HEAD.map((h, i) => (
                            <th key={i} scope="col">{h}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {ROWS.map((row, ri) => (
                        <tr key={ri}>
                            <th scope="row">{row.time}</th>
                            {row.cells.map((c, ci) => (
                                <td key={ci} rowSpan={c.rowSpan}>
                                    {c.main ? (
                                        <>
                                            <span className={styles.scheduleMain}>{c.main}</span>
                                            {c.sub && <span className={styles.scheduleSub}>{c.sub}</span>}
                                        </>
                                    ) : (
                                        <span className={styles.scheduleEmpty}>–</span>
                                    )}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
