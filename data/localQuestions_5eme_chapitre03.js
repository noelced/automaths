// ============================================================
// data/localQuestions_5eme_chapitre03.js — 5ème, chapitre 3 : Nombres rationnels
// ============================================================
// Questionnaires associés aux boutons « Ai-je bien compris ? » du cours
// (data/official/officialData_5eme_chapitre3.js). Les clés sont celles
// appelées par startQuizFromButton(...) dans le cours :
//   53101 Vocabulaire des fractions         53102 Décomposer une fraction
//   53201 Simplifier une fraction (nombres des tables de multiplication)
//   53301 Comparer des fractions            53302 Ranger et encadrer
//   53401 Additionner et soustraire         53501 Problèmes
// 10 questions par questionnaire.
// ============================================================

const localQuestions_5eme_chapitre03 = {
    "53101": [
            {
                quiz: { q: `Dans la fraction $\\frac{3}{4}$, comment appelle-t-on le nombre $4$ ?`, a: `Le dénominateur` },
                options: `Le produit ¤ Le dénominateur ¤ Le quotient ¤ Le numérateur`,
                explanation: `Dans une fraction $\\frac{a}{b}$, le nombre du bas $b$ est le <strong>dénominateur</strong> : il indique en combien de parts égales l'unité est partagée. Ici, l'unité est partagée en $4$ parts égales.`
            },
            {
                quiz: { q: `Dans la fraction $\\frac{7}{9}$, comment appelle-t-on le nombre $7$ ?`, a: `Le numérateur` },
                options: `Le reste ¤ Le dénominateur ¤ Le numérateur ¤ Le quotient`,
                explanation: `Dans une fraction $\\frac{a}{b}$, le nombre du haut $a$ est le <strong>numérateur</strong> : il indique combien de parts on prend. Ici, on prend $7$ parts.`
            },
            {
                quiz: { q: `Quelle écriture est égale à la fraction $\\frac{3}{4}$ ?`, a: `$3 \\div 4$` },
                options: `$3 \\div 4$ ¤ $3 \\times 4$ ¤ $4 \\div 3$ ¤ $3 - 4$`,
                explanation: `Une fraction est le résultat d'une division : $\\frac{3}{4} = 3 \\div 4$ (numérateur divisé par dénominateur).`
            },
            {
                quiz: { q: `Quelle est l'écriture décimale de $\\frac{8}{4}$ ?`, a: `$2$` },
                options: `$8,4$ ¤ $0,5$ ¤ $2$ ¤ $4$`,
                explanation: `$\\frac{8}{4} = 8 \\div 4 = 2$. Une fraction peut très bien être égale à un nombre entier.`
            },
            {
                quiz: { q: `<svg viewBox="0 0 320 70" xmlns="http://www.w3.org/2000/svg" style="max-width:300px; display:block; margin:8px auto; font-family:sans-serif;">
<rect x="10.0" y="15" width="37.5" height="40" fill="#5B9BD5" stroke="#1A1A1A" stroke-width="2"/>
<rect x="47.5" y="15" width="37.5" height="40" fill="#5B9BD5" stroke="#1A1A1A" stroke-width="2"/>
<rect x="85.0" y="15" width="37.5" height="40" fill="#5B9BD5" stroke="#1A1A1A" stroke-width="2"/>
<rect x="122.5" y="15" width="37.5" height="40" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
<rect x="160.0" y="15" width="37.5" height="40" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
<rect x="197.5" y="15" width="37.5" height="40" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
<rect x="235.0" y="15" width="37.5" height="40" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
<rect x="272.5" y="15" width="37.5" height="40" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
</svg><p style="margin-top:8px;">Quelle fraction de la bande est colorée ?</p>`, a: `$\\frac{3}{8}$` },
                options: `$\\frac{8}{3}$ ¤ $\\frac{3}{5}$ ¤ $\\frac{5}{8}$ ¤ $\\frac{3}{8}$`,
                explanation: `La bande est partagée en $8$ parts égales (dénominateur $8$) et $3$ parts sont colorées (numérateur $3$) : la fraction colorée est $\\frac{3}{8}$.`
            },
            {
                quiz: { q: `<svg viewBox="0 0 320 70" xmlns="http://www.w3.org/2000/svg" style="max-width:300px; display:block; margin:8px auto; font-family:sans-serif;">
<rect x="10.0" y="15" width="50.0" height="40" fill="#5B9BD5" stroke="#1A1A1A" stroke-width="2"/>
<rect x="60.0" y="15" width="50.0" height="40" fill="#5B9BD5" stroke="#1A1A1A" stroke-width="2"/>
<rect x="110.0" y="15" width="50.0" height="40" fill="#5B9BD5" stroke="#1A1A1A" stroke-width="2"/>
<rect x="160.0" y="15" width="50.0" height="40" fill="#5B9BD5" stroke="#1A1A1A" stroke-width="2"/>
<rect x="210.0" y="15" width="50.0" height="40" fill="#5B9BD5" stroke="#1A1A1A" stroke-width="2"/>
<rect x="260.0" y="15" width="50.0" height="40" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
</svg><p style="margin-top:8px;">Quelle fraction de la bande est colorée ?</p>`, a: `$\\frac{5}{6}$` },
                options: `$\\frac{5}{11}$ ¤ $\\frac{1}{6}$ ¤ $\\frac{6}{5}$ ¤ $\\frac{5}{6}$`,
                explanation: `La bande est partagée en $6$ parts égales et $5$ parts sont colorées : la fraction colorée est $\\frac{5}{6}$.`
            },
            {
                quiz: { q: `On partage une unité en $5$ parts égales et on en prend $2$. Quelle fraction obtient-on ?`, a: `$\\frac{2}{5}$` },
                options: `$\\frac{5}{2}$ ¤ $\\frac{2}{5}$ ¤ $\\frac{3}{5}$ ¤ $\\frac{2}{7}$`,
                explanation: `L'unité est partagée en $5$ parts égales : le dénominateur est $5$. On en prend $2$ : le numérateur est $2$. On obtient $\\frac{2}{5}$.`
            },
            {
                quiz: { q: `Pour quelle valeur de $b$ l'écriture $\\frac{5}{b}$ n'a-t-elle pas de sens ?`, a: `$b = 0$` },
                options: `$b = 5$ ¤ $b = 10$ ¤ $b = 1$ ¤ $b = 0$`,
                explanation: `Une fraction représente une division, et on ne peut jamais diviser par $0$. L'écriture $\\frac{5}{b}$ n'a donc pas de sens pour $b = 0$.`
            },
            {
                quiz: { q: `Quelle fraction représente le quotient de $12$ par $5$ ?`, a: `$\\frac{12}{5}$` },
                options: `$\\frac{5}{12}$ ¤ $\\frac{12}{17}$ ¤ $\\frac{7}{5}$ ¤ $\\frac{12}{5}$`,
                explanation: `Le quotient de $12$ par $5$ s'écrit $12 \\div 5 = \\frac{12}{5}$ : le dividende en haut, le diviseur en bas.`
            },
            {
                quiz: { q: `Quelle est l'écriture décimale de $\\frac{15}{5}$ ?`, a: `$3$` },
                options: `$5$ ¤ $3$ ¤ $15,5$ ¤ $0,3$`,
                explanation: `$\\frac{15}{5} = 15 \\div 5 = 3$.`
            }
        ],

    "53102": [
            {
                quiz: { q: `Quelle écriture est égale à $\\frac{17}{5}$ ?`, a: `$3 + \\frac{2}{5}$` },
                options: `$2 + \\frac{3}{5}$ ¤ $3 + \\frac{1}{5}$ ¤ $4 + \\frac{2}{5}$ ¤ $3 + \\frac{2}{5}$`,
                explanation: `On cherche le plus grand multiple de $5$ qui ne dépasse pas $17$ : $3 \\times 5 = 15$. On écrit alors $17 = 15 + 2$, donc $\\frac{17}{5} = \\frac{15}{5} + \\frac{2}{5} = 3 + \\frac{2}{5}$.`
            },
            {
                quiz: { q: `Quelle écriture est égale à $\\frac{22}{9}$ ?`, a: `$2 + \\frac{4}{9}$` },
                options: `$3 + \\frac{4}{9}$ ¤ $4 + \\frac{2}{9}$ ¤ $2 + \\frac{4}{9}$ ¤ $2 + \\frac{2}{9}$`,
                explanation: `On cherche le plus grand multiple de $9$ qui ne dépasse pas $22$ : $2 \\times 9 = 18$. On écrit alors $22 = 18 + 4$, donc $\\frac{22}{9} = \\frac{18}{9} + \\frac{4}{9} = 2 + \\frac{4}{9}$.`
            },
            {
                quiz: { q: `Quelle écriture est égale à $\\frac{31}{6}$ ?`, a: `$5 + \\frac{1}{6}$` },
                options: `$1 + \\frac{5}{6}$ ¤ $5 + \\frac{1}{6}$ ¤ $6 + \\frac{1}{6}$ ¤ $5 + \\frac{5}{6}$`,
                explanation: `On cherche le plus grand multiple de $6$ qui ne dépasse pas $31$ : $5 \\times 6 = 30$. On écrit alors $31 = 30 + 1$, donc $\\frac{31}{6} = \\frac{30}{6} + \\frac{1}{6} = 5 + \\frac{1}{6}$.`
            },
            {
                quiz: { q: `Quelle fraction est égale à $4 + \\frac{3}{7}$ ?`, a: `$\\frac{31}{7}$` },
                options: `$\\frac{12}{7}$ ¤ $\\frac{7}{11}$ ¤ $\\frac{43}{7}$ ¤ $\\frac{31}{7}$`,
                explanation: `$4 = \\frac{28}{7}$ (car $4 \\times 7 = 28$), donc $4 + \\frac{3}{7} = \\frac{28}{7} + \\frac{3}{7} = \\frac{31}{7}$.`
            },
            {
                quiz: { q: `Par quel nombre entier faut-il compléter : $\\frac{29}{8} = \\ldots + \\frac{5}{8}$ ?`, a: `$3$` },
                options: `$3$ ¤ $2$ ¤ $4$ ¤ $5$`,
                explanation: `On a $29 = 24 + 5$ et $24 = 3 \\times 8$. Donc $\\frac{29}{8} = \\frac{24}{8} + \\frac{5}{8} = 3 + \\frac{5}{8}$.`
            },
            {
                quiz: { q: `Quelle écriture est égale à $\\frac{19}{6}$ ?`, a: `$4 - \\frac{5}{6}$` },
                options: `$4 - \\frac{5}{6}$ ¤ $4 - \\frac{1}{6}$ ¤ $3 - \\frac{1}{6}$ ¤ $3 - \\frac{5}{6}$`,
                explanation: `Le multiple de $6$ juste au-dessus de $19$ est $24 = 4 \\times 6$ et $19 = 24 - 5$. Donc $\\frac{19}{6} = \\frac{24}{6} - \\frac{5}{6} = 4 - \\frac{5}{6}$.`
            },
            {
                quiz: { q: `Par quelle fraction faut-il compléter : $\\frac{13}{4} = \\frac{12}{4} + \\ldots$ ?`, a: `$\\frac{1}{4}$` },
                options: `$\\frac{3}{4}$ ¤ $\\frac{1}{3}$ ¤ $\\frac{1}{4}$ ¤ $\\frac{13}{12}$`,
                explanation: `Comme $13 = 12 + 1$, on a $\\frac{13}{4} = \\frac{12}{4} + \\frac{1}{4}$. Il faut donc compléter par $\\frac{1}{4}$.`
            },
            {
                quiz: { q: `Quel est le plus grand multiple de $7$ qui ne dépasse pas $40$ ?`, a: `$35$` },
                options: `$35$ ¤ $49$ ¤ $28$ ¤ $42$`,
                explanation: `Les multiples de $7$ sont $28$, $35$, $42$, $49$… Le plus grand qui ne dépasse pas $40$ est $35 = 5 \\times 7$ (car $42$ dépasse $40$). On en déduit $\\frac{40}{7} = \\frac{35}{7} + \\frac{5}{7} = 5 + \\frac{5}{7}$.`
            },
            {
                quiz: { q: `Quelle écriture est égale à $\\frac{25}{10}$ ?`, a: `$2 + \\frac{5}{10}$` },
                options: `$5 + \\frac{2}{10}$ ¤ $2 + \\frac{5}{10}$ ¤ $2 + \\frac{1}{10}$ ¤ $3 + \\frac{5}{10}$`,
                explanation: `On cherche le plus grand multiple de $10$ qui ne dépasse pas $25$ : $2 \\times 10 = 20$. On écrit alors $25 = 20 + 5$, donc $\\frac{25}{10} = \\frac{20}{10} + \\frac{5}{10} = 2 + \\frac{5}{10}$.`
            },
            {
                quiz: { q: `Laquelle de ces égalités est vraie ?`, a: `$\\frac{23}{5} = 4 + \\frac{3}{5}$` },
                options: `$\\frac{23}{5} = 5 + \\frac{3}{5}$ ¤ $\\frac{23}{5} = 4 + \\frac{4}{5}$ ¤ $\\frac{23}{5} = 4 + \\frac{3}{5}$ ¤ $\\frac{23}{5} = 3 + \\frac{4}{5}$`,
                explanation: `$23 = 20 + 3$ et $20 = 4 \\times 5$, donc $\\frac{23}{5} = \\frac{20}{5} + \\frac{3}{5} = 4 + \\frac{3}{5}$. Les autres égalités sont fausses : par exemple $3 + \\frac{4}{5} = \\frac{19}{5}$.`
            }
        ],

    "53201": [
            {
                quiz: { q: `Simplifie $\\frac{6}{8}$ pour obtenir une fraction irréductible.`, a: `$\\frac{3}{4}$` },
                options: `$\\frac{2}{4}$ ¤ $\\frac{3}{4}$ ¤ $\\frac{4}{6}$ ¤ $\\frac{3}{8}$`,
                explanation: `$6$ et $8$ sont dans la table de $2$ : $\\frac{6 \\div 2}{8 \\div 2} = \\frac{3}{4}$. $3$ et $4$ n'ont plus de diviseur commun autre que $1$ : la fraction est irréductible.`
            },
            {
                quiz: { q: `Simplifie $\\frac{10}{15}$ pour obtenir une fraction irréductible.`, a: `$\\frac{2}{3}$` },
                options: `$\\frac{2}{3}$ ¤ $\\frac{2}{15}$ ¤ $\\frac{3}{2}$ ¤ $\\frac{5}{10}$`,
                explanation: `$10$ et $15$ sont dans la table de $5$ : $\\frac{10 \\div 5}{15 \\div 5} = \\frac{2}{3}$. $2$ et $3$ n'ont plus de diviseur commun autre que $1$ : la fraction est irréductible.`
            },
            {
                quiz: { q: `En divisant le numérateur et le dénominateur de $\\frac{9}{15}$ par $3$, quelle fraction obtient-on ?`, a: `$\\frac{3}{5}$` },
                options: `$\\frac{3}{15}$ ¤ $\\frac{6}{12}$ ¤ $\\frac{9}{5}$ ¤ $\\frac{3}{5}$`,
                explanation: `$\\frac{9 \\div 3}{15 \\div 3} = \\frac{3}{5}$. $3$ et $5$ n'ont plus de diviseur commun autre que $1$ : la fraction est irréductible.`
            },
            {
                quiz: { q: `Simplifie $\\frac{20}{24}$ pour obtenir une fraction irréductible.`, a: `$\\frac{5}{6}$` },
                options: `$\\frac{16}{20}$ ¤ $\\frac{5}{6}$ ¤ $\\frac{10}{12}$ ¤ $\\frac{5}{24}$`,
                explanation: `$20$ et $24$ sont dans la table de $4$ : $\\frac{20 \\div 4}{24 \\div 4} = \\frac{5}{6}$. $5$ et $6$ n'ont plus de diviseur commun autre que $1$ : la fraction est irréductible. Attention : $\\frac{10}{12}$ est égale à $\\frac{5}{6}$ mais on peut encore la simplifier : ce n'est pas la forme irréductible.`
            },
            {
                quiz: { q: `Simplifie $\\frac{12}{21}$ pour obtenir une fraction irréductible.`, a: `$\\frac{4}{7}$` },
                options: `$\\frac{4}{7}$ ¤ $\\frac{9}{18}$ ¤ $\\frac{12}{7}$ ¤ $\\frac{4}{21}$`,
                explanation: `$12$ et $21$ sont dans la table de $3$ : $\\frac{12 \\div 3}{21 \\div 3} = \\frac{4}{7}$. $4$ et $7$ n'ont plus de diviseur commun autre que $1$ : la fraction est irréductible.`
            },
            {
                quiz: { q: `En divisant le numérateur et le dénominateur de $\\frac{35}{40}$ par $5$, quelle fraction obtient-on ?`, a: `$\\frac{7}{8}$` },
                options: `$\\frac{30}{35}$ ¤ $\\frac{7}{8}$ ¤ $\\frac{7}{40}$ ¤ $\\frac{35}{8}$`,
                explanation: `$\\frac{35 \\div 5}{40 \\div 5} = \\frac{7}{8}$. $7$ et $8$ n'ont plus de diviseur commun autre que $1$ : la fraction est irréductible.`
            },
            {
                quiz: { q: `Simplifie $\\frac{18}{42}$ pour obtenir une fraction irréductible.`, a: `$\\frac{3}{7}$` },
                options: `$\\frac{3}{42}$ ¤ $\\frac{3}{7}$ ¤ $\\frac{6}{14}$ ¤ $\\frac{9}{21}$`,
                explanation: `$18$ et $42$ sont dans la table de $6$ : $\\frac{18 \\div 6}{42 \\div 6} = \\frac{3}{7}$. $3$ et $7$ n'ont plus de diviseur commun autre que $1$ : la fraction est irréductible. Attention : $\\frac{9}{21}$ et $\\frac{6}{14}$ sont égales à $\\frac{3}{7}$ mais on peut encore les simplifier : elles ne sont pas irréductibles.`
            },
            {
                quiz: { q: `Simplifie $\\frac{32}{40}$ pour obtenir une fraction irréductible.`, a: `$\\frac{4}{5}$` },
                options: `$\\frac{16}{20}$ ¤ $\\frac{4}{5}$ ¤ $\\frac{32}{5}$ ¤ $\\frac{4}{8}$`,
                explanation: `$32$ et $40$ sont dans la table de $8$ : $\\frac{32 \\div 8}{40 \\div 8} = \\frac{4}{5}$. $4$ et $5$ n'ont plus de diviseur commun autre que $1$ : la fraction est irréductible. Attention : $\\frac{16}{20}$ est égale à $\\frac{4}{5}$ mais on peut encore la simplifier : ce n'est pas la forme irréductible.`
            },
            {
                quiz: { q: `En divisant le numérateur et le dénominateur de $\\frac{27}{72}$ par $9$, quelle fraction obtient-on ?`, a: `$\\frac{3}{8}$` },
                options: `$\\frac{3}{72}$ ¤ $\\frac{27}{8}$ ¤ $\\frac{18}{63}$ ¤ $\\frac{3}{8}$`,
                explanation: `$\\frac{27 \\div 9}{72 \\div 9} = \\frac{3}{8}$. $3$ et $8$ n'ont plus de diviseur commun autre que $1$ : la fraction est irréductible.`
            },
            {
                quiz: { q: `Simplifie $\\frac{63}{81}$ pour obtenir une fraction irréductible.`, a: `$\\frac{7}{9}$` },
                options: `$\\frac{54}{72}$ ¤ $\\frac{21}{27}$ ¤ $\\frac{7}{9}$ ¤ $\\frac{7}{81}$`,
                explanation: `$63$ et $81$ sont dans la table de $9$ : $\\frac{63 \\div 9}{81 \\div 9} = \\frac{7}{9}$. $7$ et $9$ n'ont plus de diviseur commun autre que $1$ : la fraction est irréductible. Attention : $\\frac{21}{27}$ est égale à $\\frac{7}{9}$ mais on peut encore la simplifier : ce n'est pas la forme irréductible.`
            }
        ],

    "53301": [
            {
                quiz: { q: `Laquelle de ces fractions est la plus grande ?`, a: `$\\frac{9}{11}$` },
                options: `$\\frac{5}{11}$ ¤ $\\frac{9}{11}$ ¤ $\\frac{3}{11}$ ¤ $\\frac{8}{11}$`,
                explanation: `Ces fractions ont le même dénominateur : la plus grande est celle qui a le plus grand numérateur. Ici, $9 > 8 > 5 > 3$ donc la plus grande est $\\frac{9}{11}$.`
            },
            {
                quiz: { q: `Quelle comparaison est correcte ?`, a: `$\\frac{3}{4} \\lt \\frac{7}{8}$` },
                options: `$\\frac{3}{4} = \\frac{7}{8}$ ¤ $\\frac{3}{4} \\lt \\frac{7}{8}$ ¤ $\\frac{3}{4} \\gt \\frac{7}{8}$ ¤ On ne peut pas les comparer`,
                explanation: `$8$ est un multiple de $4$ : $\\frac{3}{4} = \\frac{3 \\times 2}{4 \\times 2} = \\frac{6}{8}$. Comme $6 < 7$, on a $\\frac{6}{8} \\lt \\frac{7}{8}$ donc $\\frac{3}{4} \\lt \\frac{7}{8}$.`
            },
            {
                quiz: { q: `Quelle comparaison est correcte ?`, a: `$\\frac{11}{6} \\gt \\frac{5}{3}$` },
                options: `$\\frac{11}{6} \\lt \\frac{5}{3}$ ¤ $\\frac{11}{6} = \\frac{5}{3}$ ¤ On ne peut pas les comparer ¤ $\\frac{11}{6} \\gt \\frac{5}{3}$`,
                explanation: `$6$ est un multiple de $3$ : $\\frac{5}{3} = \\frac{5 \\times 2}{3 \\times 2} = \\frac{10}{6}$. Comme $11 > 10$, on a $\\frac{11}{6} \\gt \\frac{10}{6}$ donc $\\frac{11}{6} \\gt \\frac{5}{3}$.`
            },
            {
                quiz: { q: `Quelle comparaison est correcte ?`, a: `$\\frac{7}{2} = \\frac{21}{6}$` },
                options: `$\\frac{7}{2} = \\frac{21}{6}$ ¤ $\\frac{7}{2} \\lt \\frac{21}{6}$ ¤ $\\frac{7}{2} \\gt \\frac{21}{6}$ ¤ On ne peut pas les comparer`,
                explanation: `$6$ est un multiple de $2$ : $\\frac{7}{2} = \\frac{7 \\times 3}{2 \\times 3} = \\frac{21}{6}$. Les deux fractions sont donc <strong>égales</strong>.`
            },
            {
                quiz: { q: `Quelle comparaison est correcte ?`, a: `$\\frac{4}{7} \\gt \\frac{5}{9}$` },
                options: `$\\frac{4}{7} = \\frac{5}{9}$ ¤ $\\frac{4}{7} \\lt \\frac{5}{9}$ ¤ On ne peut pas les comparer ¤ $\\frac{4}{7} \\gt \\frac{5}{9}$`,
                explanation: `Dénominateur commun : $7 \\times 9 = 63$. $\\frac{4}{7} = \\frac{4 \\times 9}{7 \\times 9} = \\frac{36}{63}$ et $\\frac{5}{9} = \\frac{5 \\times 7}{9 \\times 7} = \\frac{35}{63}$. Comme $36 > 35$, on a $\\frac{4}{7} \\gt \\frac{5}{9}$.`
            },
            {
                quiz: { q: `Quelle comparaison est correcte ?`, a: `$\\frac{5}{8} \\lt \\frac{7}{11}$` },
                options: `$\\frac{5}{8} \\gt \\frac{7}{11}$ ¤ On ne peut pas les comparer ¤ $\\frac{5}{8} \\lt \\frac{7}{11}$ ¤ $\\frac{5}{8} = \\frac{7}{11}$`,
                explanation: `Dénominateur commun : $8 \\times 11 = 88$. $\\frac{5}{8} = \\frac{5 \\times 11}{8 \\times 11} = \\frac{55}{88}$ et $\\frac{7}{11} = \\frac{7 \\times 8}{11 \\times 8} = \\frac{56}{88}$. Comme $55 < 56$, on a $\\frac{5}{8} \\lt \\frac{7}{11}$.`
            },
            {
                quiz: { q: `Laquelle de ces fractions est la plus petite : $\\frac{7}{4} ; \\frac{3}{2} ; \\frac{5}{3}$ ?`, a: `$\\frac{3}{2}$` },
                options: `$\\frac{7}{4}$ ¤ $\\frac{11}{6}$ ¤ $\\frac{3}{2}$ ¤ $\\frac{5}{3}$`,
                explanation: `Dénominateur commun : $12$. $\\frac{7}{4} = \\frac{21}{12} ; \\frac{3}{2} = \\frac{18}{12} ; \\frac{5}{3} = \\frac{20}{12}$. La plus petite est $\\frac{18}{12}$, c'est-à-dire $\\frac{3}{2}$.`
            },
            {
                quiz: { q: `Pour comparer $\\frac{5}{12}$ et $\\frac{3}{4}$, par quel nombre multiplie-t-on le numérateur et le dénominateur de $\\frac{3}{4}$ ?`, a: `$3$` },
                options: `$12$ ¤ $3$ ¤ $2$ ¤ $4$`,
                explanation: `$12$ est un multiple de $4$ ($4 \\times 3 = 12$) : $\\frac{3}{4} = \\frac{3 \\times 3}{4 \\times 3} = \\frac{9}{12}$. Comme $5 < 9$, on a $\\frac{5}{12} \\lt \\frac{3}{4}$.`
            },
            {
                quiz: { q: `Pour comparer $\\frac{3}{5}$ et $\\frac{2}{7}$, quel dénominateur commun obtient-on en multipliant les deux dénominateurs ?`, a: `$35$` },
                options: `$35$ ¤ $14$ ¤ $70$ ¤ $12$`,
                explanation: `$5 \\times 7 = 35$ : $\\frac{3}{5} = \\frac{3 \\times 7}{5 \\times 7} = \\frac{21}{35}$ et $\\frac{2}{7} = \\frac{2 \\times 5}{7 \\times 5} = \\frac{10}{35}$. Comme $21 > 10$, on a $\\frac{3}{5} \\gt \\frac{2}{7}$.`
            },
            {
                quiz: { q: `Laquelle de ces fractions est la plus grande : $\\frac{2}{3} ; \\frac{5}{6} ; \\frac{3}{4} ; \\frac{7}{12}$ ?`, a: `$\\frac{5}{6}$` },
                options: `$\\frac{7}{12}$ ¤ $\\frac{2}{3}$ ¤ $\\frac{5}{6}$ ¤ $\\frac{3}{4}$`,
                explanation: `Dénominateur commun : $12$. $\\frac{2}{3} = \\frac{8}{12} ; \\frac{5}{6} = \\frac{10}{12} ; \\frac{3}{4} = \\frac{9}{12} ; \\frac{7}{12}$. La plus grande est $\\frac{10}{12}$, c'est-à-dire $\\frac{5}{6}$.`
            }
        ],

    "53302": [
            {
                quiz: { q: `Quel rangement dans l'ordre croissant est correct pour $\\frac{1}{2} ; \\frac{3}{4} ; \\frac{5}{8}$ ?`, a: `$\\frac{1}{2} \\lt \\frac{5}{8} \\lt \\frac{3}{4}$` },
                options: `$\\frac{1}{2} \\lt \\frac{5}{8} \\lt \\frac{3}{4}$ ¤ $\\frac{3}{4} \\lt \\frac{1}{2} \\lt \\frac{5}{8}$ ¤ $\\frac{5}{8} \\lt \\frac{3}{4} \\lt \\frac{1}{2}$ ¤ $\\frac{1}{2} \\lt \\frac{3}{4} \\lt \\frac{5}{8}$`,
                explanation: `Dénominateur commun : $8$. $\\frac{1}{2} = \\frac{4}{8} ; \\frac{3}{4} = \\frac{6}{8} ; \\frac{5}{8}$. Comme $4 < 5 < 6$, on obtient $\\frac{1}{2} \\lt \\frac{5}{8} \\lt \\frac{3}{4}$.`
            },
            {
                quiz: { q: `Quel rangement dans l'ordre croissant est correct pour $\\frac{2}{3} ; \\frac{5}{6} ; \\frac{1}{2} ; \\frac{7}{12}$ ?`, a: `$\\frac{1}{2} \\lt \\frac{7}{12} \\lt \\frac{2}{3} \\lt \\frac{5}{6}$` },
                options: `$\\frac{2}{3} \\lt \\frac{1}{2} \\lt \\frac{5}{6} \\lt \\frac{7}{12}$ ¤ $\\frac{5}{6} \\lt \\frac{7}{12} \\lt \\frac{1}{2} \\lt \\frac{2}{3}$ ¤ $\\frac{2}{3} \\lt \\frac{5}{6} \\lt \\frac{7}{12} \\lt \\frac{1}{2}$ ¤ $\\frac{1}{2} \\lt \\frac{7}{12} \\lt \\frac{2}{3} \\lt \\frac{5}{6}$`,
                explanation: `Dénominateur commun : $12$. $\\frac{2}{3} = \\frac{8}{12} ; \\frac{5}{6} = \\frac{10}{12} ; \\frac{1}{2} = \\frac{6}{12} ; \\frac{7}{12}$. Comme $6 < 7 < 8 < 10$, on obtient $\\frac{1}{2} \\lt \\frac{7}{12} \\lt \\frac{2}{3} \\lt \\frac{5}{6}$.`
            },
            {
                quiz: { q: `Quel rangement dans l'ordre décroissant est correct pour $\\frac{7}{4} ; 3 ; \\frac{5}{2} ; \\frac{9}{4}$ ?`, a: `$3 \\gt \\frac{5}{2} \\gt \\frac{9}{4} \\gt \\frac{7}{4}$` },
                options: `$3 \\gt \\frac{7}{4} \\gt \\frac{9}{4} \\gt \\frac{5}{2}$ ¤ $\\frac{9}{4} \\gt \\frac{7}{4} \\gt \\frac{5}{2} \\gt 3$ ¤ $\\frac{9}{4} \\gt \\frac{7}{4} \\gt 3 \\gt \\frac{5}{2}$ ¤ $3 \\gt \\frac{5}{2} \\gt \\frac{9}{4} \\gt \\frac{7}{4}$`,
                explanation: `Dénominateur commun : $4$. $\\frac{7}{4} ; 3 = \\frac{12}{4} ; \\frac{5}{2} = \\frac{10}{4} ; \\frac{9}{4}$. Comme $12 > 10 > 9 > 7$, on obtient $3 \\gt \\frac{5}{2} \\gt \\frac{9}{4} \\gt \\frac{7}{4}$.`
            },
            {
                quiz: { q: `Quel rangement dans l'ordre croissant est correct pour $\\frac{1}{2} ; \\frac{5}{4} ; 1 ; \\frac{7}{8}$ ?`, a: `$\\frac{1}{2} \\lt \\frac{7}{8} \\lt 1 \\lt \\frac{5}{4}$` },
                options: `$\\frac{1}{2} \\lt 1 \\lt \\frac{7}{8} \\lt \\frac{5}{4}$ ¤ $\\frac{1}{2} \\lt \\frac{7}{8} \\lt 1 \\lt \\frac{5}{4}$ ¤ $\\frac{5}{4} \\lt 1 \\lt \\frac{1}{2} \\lt \\frac{7}{8}$ ¤ $\\frac{5}{4} \\lt \\frac{7}{8} \\lt \\frac{1}{2} \\lt 1$`,
                explanation: `Dénominateur commun : $8$. $\\frac{1}{2} = \\frac{4}{8} ; \\frac{5}{4} = \\frac{10}{8} ; 1 = \\frac{8}{8} ; \\frac{7}{8}$. Comme $4 < 7 < 8 < 10$, on obtient $\\frac{1}{2} \\lt \\frac{7}{8} \\lt 1 \\lt \\frac{5}{4}$.`
            },
            {
                quiz: { q: `Quel encadrement de $\\frac{17}{5}$ par deux entiers consécutifs est correct ?`, a: `$3 \\lt \\frac{17}{5} \\lt 4$` },
                options: `$2 \\lt \\frac{17}{5} \\lt 3$ ¤ $3 \\lt \\frac{17}{5} \\lt 4$ ¤ $4 \\lt \\frac{17}{5} \\lt 5$ ¤ $1 \\lt \\frac{17}{5} \\lt 2$`,
                explanation: `$17 = 15 + 2$ donc $\\frac{17}{5} = \\frac{15}{5} + \\frac{2}{5} = 3 + \\frac{2}{5}$. Comme $0 < \\frac{2}{5} < 1$, on a $3 \\lt \\frac{17}{5} \\lt 4$.`
            },
            {
                quiz: { q: `Quel encadrement de $\\frac{29}{6}$ par deux entiers consécutifs est correct ?`, a: `$4 \\lt \\frac{29}{6} \\lt 5$` },
                options: `$6 \\lt \\frac{29}{6} \\lt 7$ ¤ $5 \\lt \\frac{29}{6} \\lt 6$ ¤ $4 \\lt \\frac{29}{6} \\lt 5$ ¤ $3 \\lt \\frac{29}{6} \\lt 4$`,
                explanation: `$29 = 24 + 5$ donc $\\frac{29}{6} = \\frac{24}{6} + \\frac{5}{6} = 4 + \\frac{5}{6}$. Comme $0 < \\frac{5}{6} < 1$, on a $4 \\lt \\frac{29}{6} \\lt 5$.`
            },
            {
                quiz: { q: `Quel encadrement de $\\frac{41}{8}$ par deux entiers consécutifs est correct ?`, a: `$5 \\lt \\frac{41}{8} \\lt 6$` },
                options: `$6 \\lt \\frac{41}{8} \\lt 7$ ¤ $5 \\lt \\frac{41}{8} \\lt 6$ ¤ $4 \\lt \\frac{41}{8} \\lt 5$ ¤ $8 \\lt \\frac{41}{8} \\lt 9$`,
                explanation: `$41 = 40 + 1$ donc $\\frac{41}{8} = \\frac{40}{8} + \\frac{1}{8} = 5 + \\frac{1}{8}$. Comme $0 < \\frac{1}{8} < 1$, on a $5 \\lt \\frac{41}{8} \\lt 6$.`
            },
            {
                quiz: { q: `Entre quels deux entiers consécutifs se trouve $\\frac{52}{9}$ ?`, a: `Entre $5$ et $6$` },
                options: `Entre $4$ et $5$ ¤ Entre $6$ et $7$ ¤ Entre $5$ et $6$ ¤ Entre $9$ et $10$`,
                explanation: `$5 \\times 9 = 45$ et $6 \\times 9 = 54$. Comme $45 < 52 < 54$, on a $5 \\lt \\frac{52}{9} \\lt 6$.`
            },
            {
                quiz: { q: `Quelle fraction est comprise entre $2$ et $3$ ?`, a: `$\\frac{7}{3}$` },
                options: `$\\frac{7}{3}$ ¤ $\\frac{9}{2}$ ¤ $\\frac{13}{4}$ ¤ $\\frac{5}{6}$`,
                explanation: `$\\frac{7}{3} = \\frac{6}{3} + \\frac{1}{3} = 2 + \\frac{1}{3}$ donc $2 \\lt \\frac{7}{3} \\lt 3$. Les autres fractions sont trop petites ou trop grandes.`
            },
            {
                quiz: { q: `Quel nombre est compris entre $\\frac{5}{4}$ et $\\frac{7}{4}$ ?`, a: `$\\frac{3}{2}$` },
                options: `$\\frac{9}{4}$ ¤ $2$ ¤ $\\frac{3}{2}$ ¤ $1$`,
                explanation: `$\\frac{3}{2} = \\frac{6}{4}$ et $5 < 6 < 7$ donc $\\frac{5}{4} \\lt \\frac{6}{4} \\lt \\frac{7}{4}$. Les nombres $1 = $\\frac{4}{4}$$, $2 = $\\frac{8}{4}$$ et $\\frac{9}{4}$ ne sont pas compris entre $\\frac{5}{4}$ et $\\frac{7}{4}$.`
            }
        ],

    "53401": [
            {
                quiz: { q: `Calcule $\\frac{3}{7} + \\frac{2}{7}$.`, a: `$\\frac{5}{7}$` },
                options: `$\\frac{1}{7}$ ¤ $\\frac{6}{7}$ ¤ $\\frac{5}{14}$ ¤ $\\frac{5}{7}$`,
                explanation: `Les fractions ont le même dénominateur : on additionne les numérateurs et on garde le dénominateur. $\\frac{3}{7} + \\frac{2}{7} = \\frac{3+2}{7} = \\frac{5}{7}$.`
            },
            {
                quiz: { q: `Calcule $\\frac{11}{8} - \\frac{5}{8}$ (donne le résultat sous forme irréductible).`, a: `$\\frac{3}{4}$` },
                options: `$\\frac{3}{8}$ ¤ $\\frac{1}{4}$ ¤ $\\frac{11}{3}$ ¤ $\\frac{3}{4}$`,
                explanation: `Même dénominateur : $\\frac{11}{8} - \\frac{5}{8} = \\frac{11-5}{8} = \\frac{6}{8} = \\frac{6 \\div 2}{8 \\div 2} = \\frac{3}{4}$.`
            },
            {
                quiz: { q: `Calcule $\\frac{1}{6} + \\frac{5}{12}$.`, a: `$\\frac{7}{12}$` },
                options: `$\\frac{7}{12}$ ¤ $\\frac{6}{18}$ ¤ $\\frac{6}{12}$ ¤ $\\frac{7}{24}$`,
                explanation: `$12$ est un multiple de $6$ : $\\frac{1}{6} = \\frac{1 \\times 2}{6 \\times 2} = \\frac{2}{12}$. Donc $\\frac{1}{6} + \\frac{5}{12} = \\frac{2}{12} + \\frac{5}{12} = \\frac{7}{12}$.`
            },
            {
                quiz: { q: `Calcule $\\frac{7}{3} - \\frac{5}{9}$.`, a: `$\\frac{16}{9}$` },
                options: `$\\frac{26}{9}$ ¤ $\\frac{2}{6}$ ¤ $\\frac{16}{9}$ ¤ $\\frac{2}{9}$`,
                explanation: `$9$ est un multiple de $3$ : $\\frac{7}{3} = \\frac{7 \\times 3}{3 \\times 3} = \\frac{21}{9}$. Donc $\\frac{7}{3} - \\frac{5}{9} = \\frac{21}{9} - \\frac{5}{9} = \\frac{16}{9}$.`
            },
            {
                quiz: { q: `Calcule $\\frac{3}{10} + \\frac{4}{5}$.`, a: `$\\frac{11}{10}$` },
                options: `$\\frac{7}{10}$ ¤ $\\frac{7}{15}$ ¤ $\\frac{11}{10}$ ¤ $\\frac{11}{15}$`,
                explanation: `$10$ est un multiple de $5$ : $\\frac{4}{5} = \\frac{4 \\times 2}{5 \\times 2} = \\frac{8}{10}$. Donc $\\frac{3}{10} + \\frac{4}{5} = \\frac{3}{10} + \\frac{8}{10} = \\frac{11}{10}$.`
            },
            {
                quiz: { q: `Calcule $\\frac{2}{3} + \\frac{4}{5}$.`, a: `$\\frac{22}{15}$` },
                options: `$\\frac{6}{15}$ ¤ $\\frac{6}{8}$ ¤ $\\frac{8}{15}$ ¤ $\\frac{22}{15}$`,
                explanation: `Dénominateur commun : $3 \\times 5 = 15$. $\\frac{2}{3} = \\frac{2 \\times 5}{3 \\times 5} = \\frac{10}{15}$ et $\\frac{4}{5} = \\frac{4 \\times 3}{5 \\times 3} = \\frac{12}{15}$. Donc $\\frac{2}{3} + \\frac{4}{5} = \\frac{10}{15} + \\frac{12}{15} = \\frac{22}{15}$.`
            },
            {
                quiz: { q: `Calcule $\\frac{5}{6} - \\frac{1}{4}$.`, a: `$\\frac{7}{12}$` },
                options: `$\\frac{4}{2}$ ¤ $\\frac{5}{24}$ ¤ $\\frac{1}{3}$ ¤ $\\frac{7}{12}$`,
                explanation: `Dénominateur commun : $6 \\times 4 = 24$. $\\frac{5}{6} = \\frac{5 \\times 4}{6 \\times 4} = \\frac{20}{24}$ et $\\frac{1}{4} = \\frac{1 \\times 6}{4 \\times 6} = \\frac{6}{24}$. Donc $\\frac{5}{6} - \\frac{1}{4} = \\frac{20}{24} - \\frac{6}{24} = \\frac{14}{24} = \\frac{7}{12}$.`
            },
            {
                quiz: { q: `Calcule $\\frac{7}{2} - 3$.`, a: `$\\frac{1}{2}$` },
                options: `$\\frac{7}{6}$ ¤ $\\frac{11}{2}$ ¤ $\\frac{4}{2}$ ¤ $\\frac{1}{2}$`,
                explanation: `$3 = \\frac{6}{2}$, donc $\\frac{7}{2} - 3 = \\frac{7}{2} - \\frac{6}{2} = \\frac{1}{2}$.`
            },
            {
                quiz: { q: `Quelle fraction faut-il ajouter à $\\frac{7}{12}$ pour obtenir $1$ ?`, a: `$\\frac{5}{12}$` },
                options: `$\\frac{5}{7}$ ¤ $\\frac{5}{12}$ ¤ $\\frac{1}{12}$ ¤ $\\frac{12}{7}$`,
                explanation: `$1 = \\frac{12}{12}$ donc $\\frac{12}{12} - \\frac{7}{12} = \\frac{5}{12}$. Vérification : $\\frac{7}{12} + \\frac{5}{12} = \\frac{12}{12} = 1$.`
            },
            {
                quiz: { q: `Calcule $1 - \\frac{3}{7}$.`, a: `$\\frac{4}{7}$` },
                options: `$\\frac{4}{7}$ ¤ $\\frac{4}{14}$ ¤ $\\frac{3}{7}$ ¤ $\\frac{2}{7}$`,
                explanation: `$1 = \\frac{7}{7}$ donc $1 - \\frac{3}{7} = \\frac{7}{7} - \\frac{3}{7} = \\frac{4}{7}$.`
            }
        ],

    "53501": [
            {
                quiz: { q: `Tom lit les $\\frac{2}{5}$ d'un livre le samedi et $\\frac{1}{10}$ du même livre le dimanche. Quelle fraction du livre a-t-il lue en tout ?`, a: `$\\frac{1}{2}$` },
                options: `$\\frac{2}{15}$ ¤ $\\frac{3}{15}$ ¤ $\\frac{1}{2}$ ¤ $\\frac{3}{10}$`,
                explanation: `$\\frac{2}{5} + \\frac{1}{10} = \\frac{4}{10} + \\frac{1}{10} = \\frac{5}{10} = \\frac{1}{2}$. Tom a lu la moitié du livre.`
            },
            {
                quiz: { q: `Alice a mangé $\\frac{3}{8}$ d'un gâteau. Quelle fraction du gâteau reste-t-il ?`, a: `$\\frac{5}{8}$` },
                options: `$\\frac{3}{8}$ ¤ $\\frac{8}{3}$ ¤ $\\frac{1}{8}$ ¤ $\\frac{5}{8}$`,
                explanation: `Le gâteau entier représente $1 = $\\frac{8}{8}$$. Il reste $\\frac{8}{8} - \\frac{3}{8} = \\frac{5}{8}$ du gâteau.`
            },
            {
                quiz: { q: `Dans une bouteille, on boit $\\frac{1}{3}$ du contenu, puis encore $\\frac{1}{4}$ du contenu. Quelle fraction du contenu a-t-on bue en tout ?`, a: `$\\frac{7}{12}$` },
                options: `$\\frac{2}{7}$ ¤ $\\frac{7}{12}$ ¤ $\\frac{1}{12}$ ¤ $\\frac{1}{6}$`,
                explanation: `Dénominateur commun : $12$. $\\frac{1}{3} + \\frac{1}{4} = \\frac{4}{12} + \\frac{3}{12} = \\frac{7}{12}$.`
            },
            {
                quiz: { q: `Dans un bus, $\\frac{3}{10}$ des passagers descendent au premier arrêt et $\\frac{2}{5}$ des passagers au deuxième arrêt. Quelle fraction des passagers est descendue en tout ?`, a: `$\\frac{7}{10}$` },
                options: `$\\frac{3}{5}$ ¤ $\\frac{5}{10}$ ¤ $\\frac{7}{10}$ ¤ $\\frac{5}{15}$`,
                explanation: `$10$ est un multiple de $5$ : $\\frac{2}{5} = \\frac{4}{10}$. Donc $\\frac{3}{10} + \\frac{2}{5} = \\frac{3}{10} + \\frac{4}{10} = \\frac{7}{10}$.`
            },
            {
                quiz: { q: `Dans le jardin de Camille, $\\frac{2}{5}$ est planté de fleurs et $\\frac{1}{3}$ de légumes. Quelle fraction du jardin reste-t-il pour la pelouse ?`, a: `$\\frac{4}{15}$` },
                options: `$\\frac{1}{15}$ ¤ $\\frac{4}{15}$ ¤ $\\frac{11}{15}$ ¤ $\\frac{3}{8}$`,
                explanation: `Fraction plantée : $\\frac{2}{5} + \\frac{1}{3} = \\frac{6}{15} + \\frac{5}{15} = \\frac{11}{15}$. Il reste $1 - \\frac{11}{15} = \\frac{15}{15} - \\frac{11}{15} = \\frac{4}{15}$ du jardin pour la pelouse.`
            },
            {
                quiz: { q: `Sofia dépense $\\frac{1}{4}$ de son argent pour un livre et $\\frac{1}{2}$ de son argent pour un jeu. Quelle fraction de son argent lui reste-t-il ?`, a: `$\\frac{1}{4}$` },
                options: `$\\frac{2}{6}$ ¤ $\\frac{1}{2}$ ¤ $\\frac{1}{4}$ ¤ $\\frac{3}{4}$`,
                explanation: `Fraction dépensée : $\\frac{1}{4} + \\frac{1}{2} = \\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}$. Il reste $1 - \\frac{3}{4} = \\frac{4}{4} - \\frac{3}{4} = \\frac{1}{4}$ de son argent.`
            },
            {
                quiz: { q: `Une randonnée mesure $\\frac{7}{4}$ km. Léo a déjà parcouru $\\frac{3}{2}$ km. Quelle distance lui reste-t-il à parcourir ?`, a: `$\\frac{1}{4}$ km` },
                options: `$2$ km ¤ $\\frac{3}{4}$ km ¤ $\\frac{10}{4}$ km ¤ $\\frac{1}{4}$ km`,
                explanation: `$\\frac{3}{2} = \\frac{6}{4}$ donc $\\frac{7}{4} - \\frac{3}{2} = \\frac{7}{4} - \\frac{6}{4} = \\frac{1}{4}$. Il lui reste $\\frac{1}{4}$ km.`
            },
            {
                quiz: { q: `Pour une recette, on utilise $\\frac{3}{4}$ L de lait et $\\frac{1}{2}$ L d'eau. Quel volume de liquide a-t-on utilisé en tout ?`, a: `$\\frac{5}{4}$ L` },
                options: `$\\frac{3}{8}$ L ¤ $\\frac{5}{4}$ L ¤ $1$ L ¤ $\\frac{4}{6}$ L`,
                explanation: `$\\frac{1}{2} = \\frac{2}{4}$ donc $\\frac{3}{4} + \\frac{1}{2} = \\frac{3}{4} + \\frac{2}{4} = \\frac{5}{4}$. On a utilisé $\\frac{5}{4}$ L de liquide.`
            },
            {
                quiz: { q: `Léa a mangé $\\frac{3}{8}$ d'une tarte et Max a mangé $\\frac{1}{4}$ de la même tarte. Qui a mangé le plus, et de quelle fraction de tarte en plus ?`, a: `Léa, de $\\frac{1}{8}$ de tarte en plus` },
                options: `Max, de $\\frac{1}{8}$ de tarte en plus ¤ Léa, de $\\frac{1}{4}$ de tarte en plus ¤ Léa, de $\\frac{1}{8}$ de tarte en plus ¤ Ils ont mangé autant`,
                explanation: `$\\frac{1}{4} = \\frac{2}{8}$. Comme $3 > 2$, $\\frac{3}{8} \\gt \\frac{2}{8}$ : Léa a mangé plus. La différence est $\\frac{3}{8} - \\frac{2}{8} = \\frac{1}{8}$ de tarte.`
            },
            {
                quiz: { q: `Un ruban mesure $2$ m. On en coupe $\\frac{3}{5}$ m, puis encore $\\frac{1}{2}$ m. Quelle longueur de ruban reste-t-il ?`, a: `$\\frac{9}{10}$ m` },
                options: `$\\frac{11}{10}$ m ¤ $\\frac{13}{10}$ m ¤ $\\frac{1}{10}$ m ¤ $\\frac{9}{10}$ m`,
                explanation: `Longueur coupée : $\\frac{3}{5} + \\frac{1}{2} = \\frac{6}{10} + \\frac{5}{10} = \\frac{11}{10}$ m. Il reste $2 - \\frac{11}{10} = \\frac{20}{10} - \\frac{11}{10} = \\frac{9}{10}$ m.`
            }
        ]
};
