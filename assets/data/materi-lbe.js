/* Materi Literasi dalam Bahasa Inggris (LBE) — kisi-kisi SNBT */
MATERI.LBE = {
intro: `<p>Literasi Bahasa Inggris menguji pemahaman bacaan berbahasa Inggris: ide pokok, detail, inferensi, kosakata dalam konteks, rujukan, sikap penulis, dan organisasi teks. Ada <b>20 soal dalam 20 menit</b>, biasanya 4–5 teks dengan 4–5 soal per teks.</p>
<div class="box tip"><b>Kunci sukses LBE:</b> skimming untuk gagasan besar, scanning untuk detail. Kosakata yang tidak dikenal hampir selalu bisa ditebak dari konteks, jadi jangan berhenti membaca karena satu kata.</div>`,
topik: [

{ id: 'mainidea', judul: 'Main idea, topic, and purpose', ring: 'Ide pokok, topik, judul terbaik, dan tujuan penulis (to inform, to persuade, to explain).',
html: `<h3>Main idea vs topic</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Penjelasan</th></tr>
<tr><td><b>Topic</b></td><td>apa yang dibahas, biasanya frasa singkat (<i>plastic pollution</i>).</td></tr>
<tr><td><b>Main idea</b></td><td>apa yang dikatakan tentang topik itu, berupa kalimat (<i>Plastic pollution is harming marine life faster than expected</i>).</td></tr></table></div>
<p>Kalimat topik biasanya di awal paragraf. Bila paragraf dibuka dengan pertanyaan atau anekdot, main idea sering muncul setelah kata <b>however, but, in fact</b>.</p>
<h3>Author's purpose</h3>
<table class="t"><tr><th>Purpose</th><th>Ciri</th></tr>
<tr><td>to inform / to describe</td><td>fakta netral, tanpa ajakan</td></tr>
<tr><td>to explain</td><td>menjelaskan proses/sebab (<i>how, why</i>)</td></tr>
<tr><td>to persuade / to argue</td><td>ada pendapat, <i>should, must</i>, bukti satu sisi</td></tr>
<tr><td>to criticize</td><td>menyoroti kekurangan</td></tr>
<tr><td>to entertain</td><td>cerita ringan, humor</td></tr></table>
<div class="box warn">Jawaban <b>too specific</b> (hanya satu detail) dan <b>too general</b> (lebih luas dari teks) adalah jebakan klasik.</div>`,
contoh: [
{ d: 2, q: `Read the text.
Many people believe that bats are blind. In fact, most bat species can see quite well, and some even see in color. What makes bats remarkable is that many of them also use echolocation: they emit high-pitched sounds and listen to the echoes to locate insects in complete darkness. This combination of senses allows bats to hunt efficiently at night.
What is the main idea of the text?`,
  o: ['Bats are completely blind animals.', 'Bats only hunt insects.', 'Bats use both vision and echolocation to hunt effectively.', 'Echolocation is used by all animals.', 'Bats can see colors better than humans.'], a: 2,
  e: `The text corrects the myth (bats can see) and adds echolocation, concluding that this combination makes them efficient hunters. Option C covers both. B and E are details or unsupported; D is too general.` },
{ d: 3, q: `Read the text.
Every year, millions of smartphones are thrown away while still working. Manufacturers release new models with minor improvements, and advertising convinces consumers that their devices are outdated. If we kept our phones for just one more year, we could significantly reduce electronic waste and the mining of rare metals. Before buying a new phone, ask yourself whether you really need it.
The author's purpose is to ...`,
  o: ['explain how smartphones are made', 'describe the latest smartphone models', 'persuade readers to use their phones longer', 'compare different phone manufacturers', 'entertain readers with a story about phones'], a: 2,
  e: `The author presents a problem, gives the benefit of keeping phones longer, and ends with a direct appeal ("ask yourself"). This is persuasion.` }
],
latihan: [
{ d: 2, q: `Read the text.
Urban gardens are spreading in cities around the world. Residents grow vegetables on rooftops, balconies, and empty lots. Besides providing fresh food, these gardens cool the surrounding air, give neighbors a place to meet, and teach children where food comes from.
The best title for the text is ...`,
  o: ['How to Grow Vegetables', 'The Many Benefits of Urban Gardens', 'Why Cities Are Hot', 'Rooftop Architecture', 'Children and Food'], a: 1,
  e: `The text introduces urban gardens and lists several benefits. B covers the whole text.` },
{ d: 2, q: `Read the text.
The human brain uses about 20 percent of the body's energy, even though it makes up only 2 percent of body weight. Most of this energy is used to send electrical signals between neurons. Even during sleep, the brain remains highly active, consolidating memories and clearing waste.
The text mainly discusses ...`,
  o: ['how to improve memory', 'the brain\'s high energy use and constant activity', 'the importance of sleep for the body', 'the weight of the human body', 'diseases of the brain'], a: 1,
  e: `All sentences describe how much energy the brain uses and that it is always active.` },
{ d: 3, q: `Read the text.
Some schools have banned mobile phones during lessons, claiming that phones distract students. Critics, however, argue that phones can be valuable learning tools when used properly. A recent study found that students in phone-free classrooms scored slightly higher on tests, but the difference disappeared when teachers integrated phones into structured activities.
The main point of the text is that ...`,
  o: ['phones should be banned in all schools', 'phones always improve test scores', 'the effect of phones on learning depends on how they are used', 'teachers dislike mobile phones', 'students prefer phone-free classrooms'], a: 2,
  e: `The study shows phone-free classes did better only when phones were unstructured; with structured use, the gap disappeared. So the effect depends on use.` },
{ d: 3, k: 'bs', q: `Read the text.
Coral reefs cover less than 1 percent of the ocean floor, yet they support about a quarter of all marine species. Rising sea temperatures cause corals to expel the algae living in their tissues, turning them white in a process called bleaching. Bleached corals are not dead, but they are weaker and more likely to die if high temperatures continue.
Decide whether each statement is True or False according to the text.`,
  st: ['The text aims to explain the importance of coral reefs and the threat of bleaching.', 'Bleached corals are already dead.', 'Coral reefs support a large share of marine species relative to their size.', 'The author mainly argues that tourists damage coral reefs.'],
  a: [true, false, true, false],
  e: `(1) True. (2) False: "Bleached corals are not dead". (3) True: less than 1% of the ocean floor, about 25% of species. (4) False: tourism is not mentioned.` },
{ d: 3, q: `Read the text.
When the town replaced its streetlights with LED lamps, electricity costs fell by 40 percent. However, residents soon complained that the bright white light disturbed their sleep, and biologists noted that fewer moths were seen in the area. The council is now testing warmer, dimmer LEDs.
The author's purpose is mainly to ...`,
  o: ['promote LED lamps as a perfect solution', 'describe a policy\'s benefits and unexpected drawbacks', 'explain how LED lamps are produced', 'persuade readers to save electricity', 'criticize biologists'], a: 1,
  e: `The text presents a benefit (lower costs), problems (sleep, moths), and the council's adjustment, in a neutral way.` }
] },

{ id: 'detail', judul: 'Detail and inference', ring: 'Stated details, NOT mentioned, implied information, and drawing conclusions.',
html: `<h3>Detail questions</h3>
<p>Kata kunci soal: <i>According to the text, ...; Which of the following is mentioned/NOT mentioned?</i></p>
<ol><li>Ambil kata kunci dari pertanyaan (nama, angka, istilah).</li><li>Scan teks untuk menemukan kata itu atau sinonimnya.</li><li>Baca 1–2 kalimat di sekitarnya, lalu cocokkan dengan <b>paraphrase</b> di pilihan.</li></ol>
<h3>Inference questions</h3>
<p>Kata kunci: <i>It can be inferred that ...; The author implies ...; Which statement is most likely true?</i></p>
<ul><li>Jawaban tidak tertulis langsung, tetapi <b>harus</b> didukung teks.</li><li>Hindari pilihan dengan kata ekstrem (<i>always, never, all, only</i>) kecuali teks memang menyatakannya.</li></ul>`,
contoh: [
{ d: 2, q: `Read the text.
The Great Wall of China is not a single wall but a series of walls built over many centuries. The most famous sections were constructed during the Ming Dynasty, between the 14th and 17th centuries. Contrary to popular belief, the wall is not visible to the naked eye from the Moon.
According to the text, which statement is TRUE?`,
  o: ['The Great Wall was built in one century.', 'The Great Wall can be seen from the Moon.', 'The best-known parts were built during the Ming Dynasty.', 'The wall is a single continuous structure.', 'The wall was built in the 20th century.'], a: 2,
  e: `"The most famous sections were constructed during the Ming Dynasty." Other options contradict the text.` },
{ d: 3, q: `Read the text.
Maya had practiced the piano for months. On the day of the competition, her hands trembled as she walked on stage. When the last note faded, the hall was silent for a moment, and then the audience rose to their feet.
It can be inferred that ...`,
  o: ['Maya forgot her music.', 'The audience was impressed by Maya\'s performance.', 'Maya decided to quit the piano.', 'The competition was cancelled.', 'Maya performed poorly because she was nervous.'], a: 1,
  e: `A standing ovation ("rose to their feet") implies the audience was impressed. Her trembling hands show nervousness, but the reaction suggests she played well.` }
],
latihan: [
{ d: 2, q: `Read the text.
Honey never spoils. Archaeologists have found pots of honey in ancient Egyptian tombs that are over 3,000 years old and still edible. Its low moisture content and acidic nature make it difficult for bacteria to grow.
Why does honey last so long?`,
  o: ['It is stored in tombs.', 'It is very sweet.', 'Its low moisture and acidity prevent bacterial growth.', 'It is made by Egyptian bees.', 'It contains preservatives.'], a: 2,
  e: `The last sentence states the reason: low moisture and acidity.` },
{ d: 2, q: `Read the text.
The library offers free English classes every Saturday morning. Participants must register at least three days in advance, and each class is limited to 20 people. Learning materials are provided, but participants should bring their own notebooks.
Which of the following is NOT mentioned in the text?`,
  o: ['The day the classes are held', 'The maximum number of participants', 'The registration deadline', 'The name of the teacher', 'What participants should bring'], a: 3,
  e: `Day (Saturday), limit (20), deadline (three days in advance), and notebooks are mentioned. The teacher's name is not.` },
{ d: 3, q: `Read the text.
After the factory opened upstream, fishermen in the village began to catch fewer fish. Several of them have since moved to the city to work in construction. The village school now has half as many students as it did ten years ago.
It can be inferred that ...`,
  o: ['the factory hired all the fishermen', 'the decline in fishing may have contributed to people leaving the village', 'the school was closed by the government', 'construction work pays less than fishing', 'the river became cleaner'], a: 1,
  e: `Fewer fish, fishermen moving away, and fewer students suggest out-migration linked to the fishing decline. "May have" keeps the inference reasonable.` },
{ d: 3, k: 'bs', q: `Read the text.
In 2023, the city introduced a bike-sharing program with 500 bicycles at 50 stations. Users pay through a mobile app, and the first 30 minutes of each ride are free. In the first six months, the bikes were used for about 120,000 trips, mostly by university students.
Decide whether each statement is True or False according to the text.`,
  st: ['Each station has 10 bicycles on average.', 'Riders must pay for every minute they use the bikes.', 'Most users were university students.', 'The program ended after six months.'],
  a: [true, false, true, false],
  e: `(1) 500 ÷ 50 = 10, true. (2) First 30 minutes free, false. (3) "mostly by university students", true. (4) Only the first six months are described; nothing says it ended.` },
{ d: 3, q: `Read the text.
The new medicine reduced symptoms in 70 percent of patients in the trial. However, the trial involved only 40 adults aged 20 to 35, and none of them had other health conditions. Researchers say larger studies are needed before the drug is approved.
The researchers would most likely agree that ...`,
  o: ['the medicine is safe for elderly patients', 'the trial results may not apply to all patients', 'the medicine does not work', 'the drug should be approved immediately', '70 percent of all people will be cured'], a: 1,
  e: `The small, narrow sample (young, healthy adults) and the call for larger studies show the results may not generalize.` }
] },

{ id: 'vocab', judul: 'Vocabulary in context and reference', ring: 'Menebak makna kata dari konteks, sinonim, dan rujukan kata ganti (it, they, this).',
html: `<h3>Vocabulary in context</h3>
<p>Soal: <i>The word "X" in paragraph 2 is closest in meaning to ...</i></p>
<ol><li>Ganti kata itu dengan setiap pilihan, lalu baca kalimatnya. Pilih yang maknanya tetap sama.</li><li>Gunakan petunjuk konteks: <b>definisi</b> (<i>that is, or</i>), <b>contoh</b> (<i>such as</i>), <b>kontras</b> (<i>but, unlike</i>), dan <b>sebab-akibat</b>.</li><li>Waspadai makna kamus yang paling umum tetapi tidak cocok dengan konteks.</li></ol>
<div class="box">Contoh: "The drought was so <b>severe</b> that many farmers lost their entire harvest." Akibatnya parah, jadi <i>severe</i> = <i>extreme/serious</i>.</div>
<h3>Reference</h3>
<p>Soal: <i>The word "it/they/this" refers to ...</i> Cari kata benda yang muncul <b>sebelumnya</b> dan cocok dalam jumlah (tunggal/jamak) serta makna. Uji dengan mengganti kata ganti dengan pilihan.</p>`,
contoh: [
{ d: 2, q: `"Despite the heavy rain, the volunteers were <b>determined</b> to finish cleaning the beach before sunset."
The word <b>determined</b> is closest in meaning to ...`,
  o: ['confused', 'resolved', 'tired', 'afraid', 'reluctant'], a: 1,
  e: `"Despite the heavy rain" shows they did not give up. <i>Determined</i> = firmly decided = <i>resolved</i>.` },
{ d: 3, q: `Read the text.
Scientists studied two groups of mice. The first group was given a high-sugar diet, while the second ate normal food. After eight weeks, the researchers found that <b>they</b> had developed memory problems.
The word <b>they</b> most likely refers to ...`,
  o: ['the scientists', 'the researchers', 'the mice in the first group', 'the mice in the second group', 'all the mice'], a: 2,
  e: `The study compares diets; memory problems logically belong to the mice on the high-sugar diet. Scientists and researchers do not fit the meaning.` }
],
latihan: [
{ d: 2, q: `"The museum's collection is <b>vast</b>, containing more than two million objects from every continent."
The word <b>vast</b> is closest in meaning to ...`,
  o: ['old', 'small', 'enormous', 'expensive', 'famous'], a: 2,
  e: `"More than two million objects" indicates a very large collection: <i>enormous</i>.` },
{ d: 2, q: `"Many species of frogs are <b>vulnerable</b> to changes in temperature because their skin absorbs water and chemicals easily."
The word <b>vulnerable</b> means ...`,
  o: ['easily harmed', 'resistant', 'attracted', 'unknown', 'adapted'], a: 0,
  e: `Their skin absorbs things easily, so they are easily harmed by changes.` },
{ d: 3, q: `Read the text.
The company introduced a four-day work week last year. Productivity remained stable, and employee satisfaction rose sharply. <b>This</b> encouraged two other firms in the city to try the same policy.
The word <b>This</b> refers to ...`,
  o: ['the city', 'last year', 'the positive results of the four-day week', 'employee complaints', 'the two other firms'], a: 2,
  e: `What encouraged other firms was the stable productivity and higher satisfaction, i.e., the positive results.` },
{ d: 3, k: 'bs', q: `Read the sentence.
"Unlike her <b>reserved</b> older brother, Sara is outgoing and loves meeting new people."
Decide whether each statement is True or False.`,
  st: ['The word "Unlike" signals a contrast.', '"Reserved" is similar in meaning to "shy" or "quiet".', '"Reserved" means "booked in advance" in this sentence.', 'Sara\'s brother is probably very sociable.'],
  a: [true, true, false, false],
  e: `"Unlike" contrasts Sara (outgoing) with her brother, so reserved = shy/quiet. The meaning "booked" does not fit the context, and the brother is not sociable.` },
{ d: 3, q: `"The new law was intended to <b>curb</b> air pollution by limiting the number of old vehicles on the road."
The word <b>curb</b> is closest in meaning to ...`,
  o: ['increase', 'measure', 'restrict', 'ignore', 'study'], a: 2,
  e: `Limiting old vehicles aims to reduce/restrict pollution.` }
] },

{ id: 'tone', judul: 'Tone, attitude, and opinion', ring: 'Sikap dan nada penulis, membedakan fakta dan opini, serta pandangan pihak dalam teks.',
html: `<h3>Kata sifat nada yang sering muncul</h3>
<table class="t"><tr><th>Positif</th><th>Netral</th><th>Negatif</th></tr>
<tr><td>supportive, optimistic, enthusiastic, appreciative</td><td>objective, informative, neutral</td><td>critical, skeptical, pessimistic, concerned, disapproving</td></tr></table>
<p>Cari kata bernilai rasa: <i>unfortunately, remarkably, alarming, promising, questionable</i>. Perhatikan juga kalimat penutup, karena penulis sering menegaskan sikapnya di akhir.</p>
<h3>Fact vs opinion</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Penjelasan</th></tr>
<tr><td><b>Fact</b></td><td>dapat diverifikasi (<i>The bridge is 2 km long.</i>)</td></tr>
<tr><td><b>Opinion</b></td><td>penilaian (<i>The bridge is the most beautiful in Asia.</i>) dan saran (<i>should, ought to</i>).</td></tr></table></div>
<div class="box tip">Sikap "cautiously optimistic" (optimis tetapi hati-hati) sering muncul bila penulis menyebut manfaat lalu mengingatkan risiko.</div>`,
contoh: [
{ d: 2, q: `Read the text.
The government's plan to plant one million trees is a promising start. However, unless local communities are involved in caring for the young trees, many of them may not survive the dry season.
The author's attitude toward the plan is ...`,
  o: ['completely negative', 'cautiously optimistic', 'indifferent', 'angry', 'humorous'], a: 1,
  e: `"Promising start" is positive, but "however, unless..." adds a warning: cautiously optimistic.` },
{ d: 3, q: `Which of the following sentences expresses an OPINION?`,
  o: ['The festival attracted 50,000 visitors last year.', 'Tickets cost \\$20 for adults.', 'The festival is held every August.', 'The festival should be moved to a larger venue.', 'The festival began in 1998.'], a: 3,
  e: `"Should be moved" is a suggestion, an opinion. The others can be verified.` }
],
latihan: [
{ d: 2, q: `Read the text.
Sadly, the historic cinema, which had entertained the town for nearly a century, was demolished last month to make way for a parking lot.
The tone of the sentence is ...`,
  o: ['joyful', 'regretful', 'neutral', 'excited', 'humorous'], a: 1,
  e: `"Sadly" and the description of a century-old landmark replaced by a parking lot show regret.` },
{ d: 3, q: `Read the text.
Supporters of the new exam claim it measures critical thinking. Yet the sample questions released so far rely heavily on memorized facts, and no independent study has examined its validity.
The author's attitude toward the claim is best described as ...`,
  o: ['supportive', 'skeptical', 'enthusiastic', 'neutral', 'confused'], a: 1,
  e: `The author points out evidence against the claim and lack of research: skeptical.` },
{ d: 3, k: 'bs', q: `Read the text.
(1) The city's new metro line opened in March. (2) It connects the airport to the city center in 25 minutes. (3) It is the best investment the city has ever made. (4) Every city in the country should build a similar line.
Decide whether each sentence is a FACT (True) or not (False).`,
  st: ['Sentence (1)', 'Sentence (2)', 'Sentence (3)', 'Sentence (4)'],
  a: [true, true, false, false],
  e: `(1) and (2) can be verified. (3) "the best" is a judgment. (4) "should" is a recommendation.` },
{ d: 2, q: `Read the text.
The report presents data on rainfall, temperature, and crop yields from 2010 to 2020 without drawing conclusions about their causes.
The tone of the report is ...`,
  o: ['persuasive', 'objective', 'critical', 'emotional', 'pessimistic'], a: 1,
  e: `Presenting data without conclusions is objective.` },
{ d: 3, q: `Read the text.
Online learning offered flexibility during the pandemic. Nevertheless, it is alarming that students without stable internet access fell further behind, widening an already serious gap.
The author is mainly concerned about ...`,
  o: ['the cost of laptops', 'the unequal impact of online learning', 'the flexibility of online classes', 'the end of the pandemic', 'teachers\' salaries'], a: 1,
  e: `"Alarming" and "widening an already serious gap" show concern about inequality.` }
] },

{ id: 'organisasi', judul: 'Text organization and comparing texts', ring: 'Struktur teks, fungsi paragraf, hubungan antarteks, dan informasi yang mungkin dibahas berikutnya.',
html: `<h3>Pola organisasi teks</h3>
<div class="tw"><table class="t kv"><tr><th>Konsep</th><th>Penjelasan</th></tr>
<tr><td><b>Problem–solution</b></td><td>masalah lalu usulan solusi.</td></tr>
<tr><td><b>Cause–effect</b></td><td><i>because, as a result, therefore</i>.</td></tr>
<tr><td><b>Compare–contrast</b></td><td><i>similarly, whereas, on the other hand</i>.</td></tr>
<tr><td><b>Chronological</b></td><td>urutan waktu.</td></tr>
<tr><td><b>Claim–evidence–counterargument</b></td><td>klaim, bukti, lalu pandangan lain.</td></tr></table></div>
<h3>Soal "What will the next paragraph discuss?"</h3>
<p>Lihat kalimat <b>terakhir</b>. Biasanya kalimat itu memperkenalkan topik yang akan dibahas berikutnya.</p>
<h3>Comparing two texts</h3>
<p>Untuk soal dua teks: tentukan posisi masing-masing (setuju/menolak/netral), lalu cari titik temu dan titik beda. Pertanyaan sering berbunyi: <i>Both writers agree that ...</i> atau <i>Unlike the author of Text 1, the author of Text 2 ...</i></p>`,
contoh: [
{ d: 2, q: `Read the text.
Traffic congestion in the capital costs the economy billions every year. Commuters lose hours on the road, and air quality has worsened. Several solutions have been proposed, and the most promising one is congestion pricing.
The paragraph following this text most likely discusses ...`,
  o: ['the history of the capital city', 'how congestion pricing works', 'the causes of air pollution in rural areas', 'car manufacturing', 'the life of commuters'], a: 1,
  e: `The last sentence introduces congestion pricing as the most promising solution; the next paragraph will likely explain it.` },
{ d: 3, q: `Text 1: Homework helps students practice skills and develop discipline. Studies show moderate homework is linked to higher achievement in secondary school.
Text 2: Excessive homework leads to stress and reduces time for sleep and play. However, short, purposeful assignments can reinforce learning.
Both writers would most likely agree that ...`,
  o: ['homework should be banned', 'more homework always means better results', 'a moderate amount of meaningful homework can be beneficial', 'students should not sleep less', 'teachers give too little homework'], a: 2,
  e: `Text 1 supports moderate homework; Text 2 criticizes excessive homework but accepts short, purposeful tasks. Their common ground is C.` }
],
latihan: [
{ d: 2, q: `Read the text.
First, the seeds are soaked in water overnight. Next, they are spread on a damp cloth and kept in a dark place. After three days, small sprouts appear, and they are ready to be planted.
The text is organized by ...`,
  o: ['comparison', 'problem and solution', 'chronological steps', 'cause and effect', 'argument and counterargument'], a: 2,
  e: `"First, next, after three days" mark a sequence of steps.` },
{ d: 3, q: `Read the text.
Paragraph 1: Many coastal cities face rising sea levels.
Paragraph 2: Rotterdam has built floating houses and water plazas that store rainwater.
Paragraph 3: Jakarta is constructing a giant sea wall, although critics argue it does not address land subsidence.
What is the function of paragraphs 2 and 3?`,
  o: ['To give examples of different responses to the problem in paragraph 1', 'To argue that sea levels are not rising', 'To describe the history of Rotterdam and Jakarta', 'To conclude the text', 'To criticize floating houses'], a: 0,
  e: `Paragraph 1 states a problem; paragraphs 2 and 3 show how two cities respond.` },
{ d: 3, k: 'bs', q: `Text 1: Artificial intelligence will create more jobs than it destroys, just as earlier technologies did.
Text 2: Although AI may create new jobs, workers whose tasks are automated often lack the skills to take them, so training programs are essential.
Decide whether each statement is True or False.`,
  st: ['Both texts acknowledge that AI can create new jobs.', 'Text 2 completely rejects the idea that AI creates jobs.', 'Text 2 emphasizes the need for retraining.', 'Text 1 argues that AI will cause mass unemployment.'],
  a: [true, false, true, false],
  e: `Both accept job creation. Text 2 adds a concern and proposes training but does not reject job creation. Text 1 is optimistic, not predicting mass unemployment.` },
{ d: 2, q: `Read the text.
Electric cars produce no exhaust emissions. On the other hand, their batteries require mining lithium and cobalt, which can damage the environment.
The phrase "On the other hand" signals ...`,
  o: ['an example', 'a contrast', 'a conclusion', 'a time sequence', 'a definition'], a: 1,
  e: `It introduces a contrasting drawback.` },
{ d: 3, q: `Read the text.
For decades, scientists believed that adult brains could not grow new neurons. Recent research, however, has found evidence of neurogenesis in the hippocampus, a region linked to memory. These findings raise an important question: can lifestyle choices increase the number of new neurons?
The next paragraph will most likely discuss ...`,
  o: ['the structure of the hippocampus in animals', 'lifestyle factors that may influence the growth of new neurons', 'why scientists were wrong for decades', 'the history of brain surgery', 'memory games for children'], a: 1,
  e: `The final sentence poses the question about lifestyle and new neurons, which the next paragraph will likely address.` }
] }
]
};
