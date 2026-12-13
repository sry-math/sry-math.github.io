import { BookCover } from "./BookCover";
import styles from "../page.module.css";
import curriculum from "./curriculum.module.css";
import { Section } from "@/components/Section";
import { Card } from "@/components/Card";

const books = [
    { title: "내성 pre", cover: "pre", description: "방학 동안 다음 학기 내신을 준비합니다. 자주 출제되는 문제를 풀며 핵심 개념과 문제 유형을 익힙니다." },
    { title: "내성", cover: "naeseong", description: "학기 중에는 전국의 고난도 문제와 교육청·평가원 기출문제를 풀며 내신과 수능을 함께 준비합니다." },
    { title: "항상성", cover: "hangsang", description: "예비 고3 겨울방학에는 76점을 목표로 평가원과 수능 기출문제를 분석하고 자주 나오는 유형을 연습합니다." },
    { title: "사교성", cover: "sagyo", description: "고3을 앞두고 사관학교와 교육청의 출제 경향을 살펴봅니다. 난도 높은 문제에 접근하는 사고력을 기릅니다." },
    { title: "수평성", cover: "supyeong", description: "수능과 평가원의 고난도 문항을 분석하고 올해의 출제 방향을 짚어 봅니다." },
    { title: "반성", cover: "banseong", description: "수능 직전, 그동안 풀었던 고난도 문제와 자주 나오는 문항, 수능 연계 교재의 내용을 한 권으로 복습합니다." },
];

export default function StudentsPage() {
    return (
        <div className="container">
            <section className={styles.hero} style={{ minHeight: '50vh' }}>
                <h1 className={styles.title}>학생용 안내</h1>
                <p className={styles.subtitle}>
                    성락윤 선생님은 여러분들을 위해 다음과 같은 과정을 적용합니다. <br />
                    한 페이지에 담길 수 없는 많은 이야기가 있지만, <br />
                    모쪼록 학생 여러분이 읽어보시고 이해 될 수 있도록 작성하였습니다.
                </p>
                <div style={{ marginTop: '2rem' }}>
                    <a href="/portfolio" className={styles.ctaButton}>수업 영상 및 후기 보기</a>
                </div>
            </section>

            <Section title="학년별 커리큘럼" className={curriculum.plan}>
                <table>
                    <caption>고1 · 고2</caption>
                    <thead>
                        <tr><th scope="col">학기</th><th scope="col">교재와 학습 내용</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">겨울학기</th><td>고쟁이 · 내성 pre</td></tr>
                        <tr><th scope="row">1학기</th><td>고쟁이 · 내성 · 학교별 변형 문항</td></tr>
                        <tr><th scope="row">여름학기</th><td>고쟁이 · 내성 pre</td></tr>
                        <tr><th scope="row">2학기</th><td>고쟁이 · 내성 · 학교별 변형 문항</td></tr>
                    </tbody>
                </table>
                <table>
                    <caption>고3</caption>
                    <thead>
                        <tr>
                            <th scope="col">기간</th>
                            <th scope="col">학습 범위</th>
                            <th scope="col">교재</th>
                            <th scope="col">실전 연습</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th scope="row">12월~2월</th>
                            <td>사관학교 및 교육청 킬러·준킬러 문항</td>
                            <td>사교성</td>
                            <td>평가원 유형 정리</td>
                        </tr>
                        <tr>
                            <th scope="row">3월~4월</th>
                            <td>수능특강 (중간)</td>
                            <td rowSpan={2}>수평성<br />(수능 및 평가원 킬러·준킬러 문항)</td>
                            <td rowSpan={2}>평가원 대비 실전 모의고사</td>
                        </tr>
                        <tr><th scope="row">5월~6월</th><td>수능특강 (기말)</td></tr>
                        <tr>
                            <th scope="row">7월~8월</th>
                            <td>수능완성</td>
                            <td rowSpan={3}>반성<br />(수능을 위한 마무리 오답 노트)</td>
                            <td rowSpan={2}>수능 대비 실전 모의고사</td>
                        </tr>
                        <tr><th scope="row">9월</th><td rowSpan={2}>수능완성 변형</td></tr>
                        <tr><th scope="row">10월</th><td>파이널</td></tr>
                        <tr><th scope="row">11월</th><td colSpan={3}>수능</td></tr>
                    </tbody>
                </table>
            </Section>

            <Section id="books" title="교재 소개">
                <ul className={curriculum.books}>
                    {books.map(({ title, cover, description }) => (
                        <li key={cover}>
                            <BookCover title={title} cover={cover} />
                            <div>
                                <h3>{title}</h3>
                                <p>{description}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </Section>

            <Section title="수업 방식">
                <div className={styles.grid}>
                    <Card
                        title="1. 개념 정리"
                        description="증명을 통한 수업을 진행합니다. 증명 없는 암기는 하지 않습니다."
                    />
                    <Card
                        title="2. 문제 풀이"
                        description="꼭 문제를 풀어보고, 실전에 적용합니다."
                    />
                    <Card
                        title="3. 오답 검토"
                        description="풀이법의 문제 또는 수학적 사고력에 더딤이 있는 부분을 확인합니다."
                    />
                    <Card
                        title="4. 밀착 관리"
                        description="개인별 관리를 통하여, 더 나아가는 방향을 추구합니다."
                    />
                </div>
                <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                    <ul className={styles.list}>
                        <li className={styles.listItem}>해당 내용들은 절대 어기지 않으며, 누적으로 관리됩니다.</li>
                    </ul>
                </div>
            </Section>

        </div>
    );
}
