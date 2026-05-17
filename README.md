# Gym Tracker (Projekti në React)

Ky është projekti ynë përfundimtar për lëndën. Vendosëm të bëjmë një aplikacion të thjeshtë për palestër (Fitness Tracker) sepse menduam që do ishte një problem real që mund ta zgjidhnim me kod dhe diçka që mund të na hyjë në punë.

## Grupi i Punës dhe Ndarja e Detyrave
Projekti u punua në grup, ku detyrat u ndanë në këtë mënyrë:

1. Klejvi Haka(Pjesa Kryesore & Logjika):
   - Ngritja e strukturës së projektit dhe React Router (App.js).
   - Krijimi i logjikës komplekse për stërvitjen (ActiveWorkout.js).
   - Krijimi dhe fshirja e ushtrimeve brenda programeve (ProgramDetails.js).

2. Klaudio Gremi (Ndërfaqja & Hyrja):
   - Ndërtimi i formës së hyrjes (Login.js) dhe faqes Kryesore (Dashboard.js).
   - Struktura vizuale e aplikacionit dhe dizajnimi (CSS).
   - Ndërtimi i listës së programeve (Programs.js).

3. Bekim Lala (Të Dhënat & Analitika):
   - Përpilimi i databazës me 120 ushtrime (exercisesData.js).
   - Ndërtimi i faqes së Historikut për të parë stërvitjet e kaluara (History.js).
   - Llogaritjet e progresit dhe vizualizimi i peshave (Progress.js).

## Çfarë bën aplikacioni?
Në këtë projekt ne mund të:
- Krijoj programet e mia të palestrës (p.sh. Push Day, Pull Day, Leg Day).
- Të zgjedh dhe të shtoj ushtrimet që dua tek secili program.
- Të mbaj shënim sa sete, sa peshë (kg) dhe sa përsëritje kam bërë kur stërvitem.
- Të shoh progresin tim me kalimin e kohës për të parë nëse po rritem në pesha.

## Teknologjitë që kam përdorur
- React.js: Ndërtuam të gjithë pamjen me komponentë të React sipas kërkesave të lëndës.
- React Router: E përdorëm që të kalojmë nga një faqe te tjetra pa i bërë refresh faqes.
- LocalStorage: Ngaqë detyra lejonte të mos përdornim një backend apo databazë reale, zgjodhëm t'i ruajmë të dhënat tek memoria e shfletuesit. Kështu, edhe po u mbyll browser-i, asgjë nuk fshihet. Madje e kemi bërë që nëse bën log in me një email tjetër, secili person mban të dhënat e veta të ndara!
- CSS: Përdorëm inline styles kryesisht, për t'i dhënë një pamje Dark Mode të thjeshtë dhe të pastër.

## Si i kemi plotësuar kërkesat e detyrës
- Komponentët: Kemi ndërtuar mbi 5 komponentë, si p.sh App, Dashboard, Programs, ActiveWorkout, History, Progress, etj.
- State dhe Effect: Kemi përdorur useState kudo për të mbajtur listat e të dhënave, dhe useEffect për t'i lexuar ato nga LocalStorage sapo të hapet faqja.
- Format: Përdorëm një formë hyrjeje (Login) ku thjesht jep emailin, dhe një formë tjetër popup për të krijuar programe të reja.
- CRUD (Create, Read, Update, Delete): 
  - Krijoj programe të reja dhe stërvitje (Create).
  - Lexoj dhe shfaq listën e programeve dhe historikun e plotë (Read).
  - Fus ushtrime të reja brenda një programi që tashmë ekziston (Update).
  - Mund të fshij ushtrime tek e tek, ose programe të plota nga lista (Delete).

## Si ta hapni projektin
Nëse doni ta hapni këtë projekt në kompjuterin tuaj, hapat janë të thjeshtë:
1. Shkarkoni këtë dosje dhe hapeni në terminal.
2. Shkruani npm install që të instalohen paketat e Node.js.
3. Shkruani npm start për ta parë direkt në shfletuesin tuaj (zakonisht hapet në localhost:3000).
