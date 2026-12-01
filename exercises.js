/*
 * Biblioteca de exercícios — edita à vontade.
 * Formato: ex(id, nome, equipamento, primários, secundários, extras)
 *   id          — único, sem espaços (não alteres depois de teres histórico com ele)
 *   nome        — "Nome PT (Nome EN)"
 *   equipamento — um de EQUIPAMENTOS
 *   primários / secundários — músculos separados por vírgula (ver MUSCULOS)
 *   extras      — opcional: { carga: 'barra'|'halter'|'maquina'|'corporal'|'assistido'|'kettlebell', videoUrl: 'https://...' }
 * Tipo de carga por defeito vem do equipamento:
 *   Barra/Smith → 'barra' (kg total com barra) · Halteres → 'halter' (kg por halter)
 *   Máquinas/Cabo → 'maquina' (valor da placa/pino) · Peso corporal → 'corporal' (kg = lastro)
 *   Peso corporal assistido → 'assistido' (kg = assistência) · Kettlebell → 'kettlebell'
 */
const MUSCULOS = ['Peito','Costas','Trapézio','Lombar','Ombro frontal','Ombro lateral','Ombro posterior','Bíceps','Tríceps','Antebraço','Abdominais','Oblíquos','Quadríceps','Isquiotibiais','Glúteos','Adutores','Abdutores','Gémeos'];
const EQUIPAMENTOS = ['Barra','Halteres','Máquina (placas/pino)','Máquina (discos)','Cabo/Polia','Smith','Kettlebell','Peso corporal','Peso corporal assistido'];

const B='Barra', H='Halteres', MP='Máquina (placas/pino)', MD='Máquina (discos)', C='Cabo/Polia', S='Smith', K='Kettlebell', PC='Peso corporal', PA='Peso corporal assistido';
const CARGA_POR_EQUIP = {[B]:'barra',[S]:'barra',[H]:'halter',[MP]:'maquina',[MD]:'maquina',[C]:'maquina',[K]:'kettlebell',[PC]:'corporal',[PA]:'assistido'};
const _l = s => s ? s.split(',').map(x => x.trim()).filter(Boolean) : [];
function ex(id, nome, equipamento, prim, sec, extras = {}) {
  return { id, nome, equipamento, primarios: _l(prim), secundarios: _l(sec), carga: extras.carga || CARGA_POR_EQUIP[equipamento], videoUrl: extras.videoUrl || '' };
}

const EXERCICIOS = [
  // ── PEITO ──
  ex('supino-barra','Supino plano com barra (Bench Press)',B,'Peito','Tríceps,Ombro frontal'),
  ex('supino-inclinado-barra','Supino inclinado com barra (Incline Bench Press)',B,'Peito,Ombro frontal','Tríceps'),
  ex('supino-declinado-barra','Supino declinado com barra (Decline Bench Press)',B,'Peito','Tríceps,Ombro frontal'),
  ex('supino-pega-fechada','Supino pega fechada (Close-Grip Bench Press)',B,'Tríceps','Peito,Ombro frontal'),
  ex('supino-halteres','Supino plano com halteres (Dumbbell Bench Press)',H,'Peito','Tríceps,Ombro frontal'),
  ex('supino-inclinado-halteres','Supino inclinado com halteres (Incline Dumbbell Press)',H,'Peito,Ombro frontal','Tríceps'),
  ex('supino-declinado-halteres','Supino declinado com halteres (Decline Dumbbell Press)',H,'Peito','Tríceps'),
  ex('squeeze-press','Squeeze press com halteres (Dumbbell Squeeze Press)',H,'Peito','Tríceps,Ombro frontal'),
  ex('aberturas-halteres','Aberturas com halteres (Dumbbell Fly)',H,'Peito','Ombro frontal'),
  ex('aberturas-inclinadas-halteres','Aberturas inclinadas com halteres (Incline Dumbbell Fly)',H,'Peito','Ombro frontal'),
  ex('supino-smith','Supino plano no Smith (Smith Machine Bench Press)',S,'Peito','Tríceps,Ombro frontal'),
  ex('supino-inclinado-smith','Supino inclinado no Smith (Smith Machine Incline Press)',S,'Peito,Ombro frontal','Tríceps'),
  ex('chest-press','Chest press máquina (Chest Press Machine)',MP,'Peito','Tríceps,Ombro frontal'),
  ex('chest-press-inclinado','Chest press inclinado máquina (Incline Chest Press Machine)',MP,'Peito,Ombro frontal','Tríceps'),
  ex('chest-press-discos','Chest press de discos (Plate-Loaded Chest Press)',MD,'Peito','Tríceps,Ombro frontal'),
  ex('chest-press-inclinado-discos','Chest press inclinado de discos (Plate-Loaded Incline Press)',MD,'Peito,Ombro frontal','Tríceps'),
  ex('chest-press-declinado-discos','Chest press declinado de discos (Plate-Loaded Decline Press)',MD,'Peito','Tríceps'),
  ex('peck-deck','Peck deck / Butterfly (Pec Deck)',MP,'Peito','Ombro frontal'),
  ex('crossover-cabos','Crossover nos cabos (Cable Crossover)',C,'Peito','Ombro frontal'),
  ex('crossover-baixo-cima','Crossover de baixo para cima (Low-to-High Cable Fly)',C,'Peito','Ombro frontal'),
  ex('crossover-cima-baixo','Crossover de cima para baixo (High-to-Low Cable Fly)',C,'Peito','Ombro frontal'),
  ex('supino-cabo','Press de peito no cabo (Cable Chest Press)',C,'Peito','Tríceps,Ombro frontal'),
  ex('flexoes','Flexões (Push-up)',PC,'Peito','Tríceps,Ombro frontal,Abdominais'),
  ex('flexoes-declinadas','Flexões declinadas (Decline Push-up)',PC,'Peito,Ombro frontal','Tríceps'),
  ex('fundos-peito','Fundos nas paralelas — peito (Chest Dip)',PC,'Peito','Tríceps,Ombro frontal'),
  ex('fundos-assistidos','Fundos assistidos na máquina (Assisted Dip)',PA,'Tríceps,Peito','Ombro frontal'),
  ex('pullover-halter','Pullover com halter (Dumbbell Pullover)',H,'Peito,Costas','Tríceps'),

  // ── COSTAS ──
  ex('peso-morto','Peso morto (Deadlift)',B,'Isquiotibiais,Glúteos,Lombar','Costas,Trapézio,Quadríceps,Antebraço'),
  ex('rack-pull','Rack pull (Rack Pull)',B,'Lombar,Trapézio,Glúteos','Costas,Isquiotibiais,Antebraço'),
  ex('remada-curvada-barra','Remada curvada com barra (Bent Over Row)',B,'Costas','Bíceps,Ombro posterior,Trapézio,Lombar'),
  ex('remada-pendlay','Remada Pendlay (Pendlay Row)',B,'Costas','Bíceps,Ombro posterior,Trapézio,Lombar'),
  ex('remada-t','Remada T (T-Bar Row)',MD,'Costas','Bíceps,Ombro posterior,Trapézio'),
  ex('remada-smith','Remada curvada no Smith (Smith Machine Row)',S,'Costas','Bíceps,Ombro posterior'),
  ex('remada-halter','Remada unilateral com halter (One-Arm Dumbbell Row)',H,'Costas','Bíceps,Ombro posterior'),
  ex('remada-halteres-banco','Remada com halteres apoiado no banco (Chest-Supported Dumbbell Row)',H,'Costas','Bíceps,Ombro posterior,Trapézio'),
  ex('remada-kettlebell','Remada com kettlebell (Kettlebell Row)',K,'Costas','Bíceps,Ombro posterior'),
  ex('elevacoes','Elevações (Pull-up)',PC,'Costas','Bíceps,Antebraço'),
  ex('elevacoes-supinas','Elevações supinas (Chin-up)',PC,'Costas,Bíceps','Antebraço'),
  ex('elevacoes-assistidas','Elevações assistidas na máquina (Assisted Pull-up)',PA,'Costas','Bíceps'),
  ex('elevacoes-supinas-assistidas','Elevações supinas assistidas (Assisted Chin-up)',PA,'Costas,Bíceps',''),
  ex('remada-invertida','Remada invertida (Inverted Row)',PC,'Costas','Bíceps,Ombro posterior'),
  ex('puxada-frente','Puxada à frente (Lat Pulldown)',C,'Costas','Bíceps,Ombro posterior'),
  ex('puxada-neutra','Puxada pega neutra (Close-Grip Lat Pulldown)',C,'Costas','Bíceps'),
  ex('puxada-supinada','Puxada pega supinada (Reverse-Grip Lat Pulldown)',C,'Costas','Bíceps'),
  ex('puxada-unilateral','Puxada unilateral no cabo (Single-Arm Lat Pulldown)',C,'Costas','Bíceps'),
  ex('puxada-discos','Puxada na máquina de discos (Plate-Loaded Lat Pulldown)',MD,'Costas','Bíceps,Ombro posterior'),
  ex('puxada-maquina','Puxada na máquina (Machine Lat Pulldown)',MP,'Costas','Bíceps'),
  ex('remada-sentada-cabo','Remada sentada no cabo (Seated Cable Row)',C,'Costas','Bíceps,Ombro posterior,Trapézio'),
  ex('remada-sentada-larga','Remada sentada pega larga (Wide-Grip Cable Row)',C,'Costas,Ombro posterior','Trapézio,Bíceps'),
  ex('remada-cabo-unilateral','Remada unilateral no cabo (Single-Arm Cable Row)',C,'Costas','Bíceps,Ombro posterior'),
  ex('remada-maquina','Remada máquina com apoio de peito (Chest-Supported Machine Row)',MP,'Costas','Bíceps,Ombro posterior,Trapézio'),
  ex('remada-discos','Remada máquina de discos (Plate-Loaded Seated Row)',MD,'Costas','Bíceps,Ombro posterior'),
  ex('remada-baixa-discos','Remada baixa iso-lateral (Iso-Lateral Low Row)',MD,'Costas','Bíceps,Trapézio'),
  ex('remada-alta-discos','Remada alta iso-lateral (Iso-Lateral High Row)',MD,'Costas','Ombro posterior,Bíceps'),
  ex('pullover-maquina','Pullover máquina (Machine Pullover)',MP,'Costas','Peito,Tríceps'),
  ex('pullover-cabo','Pullover no cabo braços estendidos (Straight-Arm Pulldown)',C,'Costas','Tríceps'),
  ex('hiperextensoes','Hiperextensões (Back Extension)',PC,'Lombar','Glúteos,Isquiotibiais'),
  ex('lombar-maquina','Lombar na máquina (Back Extension Machine)',MP,'Lombar','Glúteos'),
  ex('good-morning','Good morning (Good Morning)',B,'Isquiotibiais,Lombar','Glúteos'),

  // ── TRAPÉZIO ──
  ex('encolhimentos-barra','Encolhimentos com barra (Barbell Shrug)',B,'Trapézio','Antebraço'),
  ex('encolhimentos-halteres','Encolhimentos com halteres (Dumbbell Shrug)',H,'Trapézio','Antebraço'),
  ex('encolhimentos-smith','Encolhimentos no Smith (Smith Machine Shrug)',S,'Trapézio','Antebraço'),
  ex('encolhimentos-maquina','Encolhimentos na máquina (Machine Shrug)',MD,'Trapézio','Antebraço'),
  ex('encolhimentos-cabo','Encolhimentos no cabo (Cable Shrug)',C,'Trapézio',''),
  ex('remada-alta-barra','Remada alta com barra (Upright Row)',B,'Ombro lateral,Trapézio','Bíceps'),
  ex('remada-alta-cabo','Remada alta no cabo (Cable Upright Row)',C,'Ombro lateral,Trapézio','Bíceps'),

  // ── OMBROS ──
  ex('press-militar','Press militar com barra (Overhead Press)',B,'Ombro frontal','Ombro lateral,Tríceps,Trapézio'),
  ex('press-militar-sentado','Press de ombros sentado com barra (Seated Barbell Press)',B,'Ombro frontal','Ombro lateral,Tríceps'),
  ex('press-ombros-halteres','Press de ombros com halteres (Dumbbell Shoulder Press)',H,'Ombro frontal','Ombro lateral,Tríceps'),
  ex('arnold-press','Arnold press (Arnold Press)',H,'Ombro frontal,Ombro lateral','Tríceps'),
  ex('press-ombros-smith','Press de ombros no Smith (Smith Machine Shoulder Press)',S,'Ombro frontal','Ombro lateral,Tríceps'),
  ex('shoulder-press-maquina','Shoulder press máquina (Shoulder Press Machine)',MP,'Ombro frontal','Ombro lateral,Tríceps'),
  ex('shoulder-press-discos','Shoulder press de discos (Plate-Loaded Shoulder Press)',MD,'Ombro frontal','Ombro lateral,Tríceps'),
  ex('landmine-press','Landmine press (Landmine Press)',B,'Ombro frontal','Peito,Tríceps'),
  ex('press-kettlebell','Press de ombro com kettlebell (Kettlebell Press)',K,'Ombro frontal','Tríceps,Ombro lateral'),
  ex('elevacoes-laterais','Elevações laterais com halteres (Lateral Raise)',H,'Ombro lateral','Trapézio'),
  ex('elevacoes-laterais-maquina','Elevações laterais máquina (Lateral Raise Machine)',MP,'Ombro lateral','Trapézio'),
  ex('elevacao-lateral-cabo','Elevação lateral no cabo (Cable Lateral Raise)',C,'Ombro lateral',''),
  ex('y-raise','Y-raise inclinado com halteres (Incline Y-Raise)',H,'Ombro lateral','Ombro posterior,Trapézio'),
  ex('elevacoes-frontais','Elevações frontais com halteres (Front Raise)',H,'Ombro frontal','Peito'),
  ex('elevacao-frontal-cabo','Elevação frontal no cabo (Cable Front Raise)',C,'Ombro frontal',''),
  ex('elevacao-frontal-barra','Elevação frontal com barra (Barbell Front Raise)',B,'Ombro frontal','Peito'),
  ex('reverse-fly-maquina','Reverse fly máquina (Reverse Pec Deck)',MP,'Ombro posterior','Trapézio,Costas'),
  ex('aberturas-posteriores','Aberturas posteriores com halteres (Rear Delt Fly)',H,'Ombro posterior','Trapézio'),
  ex('aberturas-posteriores-cabo','Aberturas posteriores no cabo (Cable Rear Delt Fly)',C,'Ombro posterior','Trapézio'),
  ex('face-pull','Face pull (Face Pull)',C,'Ombro posterior','Trapézio,Ombro lateral'),

  // ── BÍCEPS ──
  ex('curl-barra','Curl com barra (Barbell Curl)',B,'Bíceps','Antebraço'),
  ex('curl-barra-ez','Curl com barra EZ (EZ-Bar Curl)',B,'Bíceps','Antebraço'),
  ex('curl-halteres','Curl com halteres (Dumbbell Curl)',H,'Bíceps','Antebraço'),
  ex('curl-martelo','Curl martelo (Hammer Curl)',H,'Bíceps,Antebraço',''),
  ex('curl-inclinado','Curl inclinado com halteres (Incline Dumbbell Curl)',H,'Bíceps',''),
  ex('curl-concentrado','Curl concentrado (Concentration Curl)',H,'Bíceps',''),
  ex('curl-aranha','Curl aranha (Spider Curl)',H,'Bíceps',''),
  ex('curl-scott-barra','Curl Scott com barra (Barbell Preacher Curl)',B,'Bíceps','Antebraço'),
  ex('curl-scott-halter','Curl Scott com halter (Dumbbell Preacher Curl)',H,'Bíceps',''),
  ex('biceps-maquina','Bíceps máquina Scott (Machine Preacher Curl)',MP,'Bíceps','Antebraço'),
  ex('curl-cabo','Curl no cabo (Cable Curl)',C,'Bíceps','Antebraço'),
  ex('curl-corda','Curl martelo na corda (Cable Rope Hammer Curl)',C,'Bíceps,Antebraço',''),
  ex('curl-bayesian','Curl Bayesian no cabo (Bayesian Cable Curl)',C,'Bíceps',''),
  ex('curl-cabo-alto','Curl no cabo alto (Overhead Cable Curl)',C,'Bíceps',''),
  ex('curl-inverso','Curl inverso (Reverse Curl)',B,'Antebraço','Bíceps'),
  ex('curl-kettlebell','Curl com kettlebell (Kettlebell Curl)',K,'Bíceps','Antebraço'),

  // ── TRÍCEPS ──
  ex('triceps-corda','Tríceps na corda (Triceps Rope Pushdown)',C,'Tríceps',''),
  ex('triceps-barra-cabo','Tríceps na polia com barra (Triceps Pushdown)',C,'Tríceps',''),
  ex('triceps-barra-v','Tríceps na polia barra V (V-Bar Pushdown)',C,'Tríceps',''),
  ex('triceps-unilateral-cabo','Tríceps unilateral no cabo (Single-Arm Pushdown)',C,'Tríceps',''),
  ex('triceps-overhead-cabo','Extensão de tríceps acima da cabeça no cabo (Overhead Cable Extension)',C,'Tríceps',''),
  ex('triceps-frances','Tríceps francês / Skullcrusher com barra (Skullcrusher)',B,'Tríceps',''),
  ex('triceps-frances-halteres','Skullcrusher com halteres (Dumbbell Skullcrusher)',H,'Tríceps',''),
  ex('triceps-overhead-halter','Extensão de tríceps acima da cabeça com halter (Overhead Dumbbell Extension)',H,'Tríceps',''),
  ex('triceps-coice','Coice de tríceps (Triceps Kickback)',H,'Tríceps',''),
  ex('triceps-coice-cabo','Coice de tríceps no cabo (Cable Kickback Triceps)',C,'Tríceps',''),
  ex('triceps-maquina','Tríceps máquina (Triceps Extension Machine)',MP,'Tríceps',''),
  ex('dips-maquina','Dips sentado máquina (Seated Dip Machine)',MP,'Tríceps','Peito,Ombro frontal'),
  ex('fundos-triceps','Fundos nas paralelas — tríceps (Triceps Dip)',PC,'Tríceps','Peito,Ombro frontal'),
  ex('fundos-banco','Fundos no banco (Bench Dip)',PC,'Tríceps','Ombro frontal'),
  ex('flexoes-diamante','Flexões diamante (Diamond Push-up)',PC,'Tríceps','Peito'),
  ex('supino-fechado-smith','Supino fechado no Smith (Smith Close-Grip Press)',S,'Tríceps','Peito'),

  // ── ANTEBRAÇO ──
  ex('curl-pulso','Flexão de pulso com barra (Wrist Curl)',B,'Antebraço',''),
  ex('curl-pulso-inverso','Extensão de pulso com barra (Reverse Wrist Curl)',B,'Antebraço',''),
  ex('curl-pulso-halter','Flexão de pulso com halter (Dumbbell Wrist Curl)',H,'Antebraço',''),
  ex('farmer-walk','Farmer walk (Farmer\'s Walk)',H,'Antebraço,Trapézio','Abdominais,Glúteos'),
  ex('suspensao-barra','Suspensão na barra (Dead Hang)',PC,'Antebraço','Costas'),

  // ── QUADRÍCEPS / PERNAS ──
  ex('agachamento','Agachamento com barra (Barbell Squat)',B,'Quadríceps,Glúteos','Adutores,Isquiotibiais,Lombar'),
  ex('agachamento-frontal','Agachamento frontal (Front Squat)',B,'Quadríceps','Glúteos,Abdominais'),
  ex('agachamento-smith','Agachamento no Smith (Smith Machine Squat)',S,'Quadríceps,Glúteos','Adutores'),
  ex('agachamento-goblet','Agachamento goblet (Goblet Squat)',H,'Quadríceps,Glúteos','Adutores,Abdominais'),
  ex('agachamento-goblet-kb','Agachamento goblet com kettlebell (Kettlebell Goblet Squat)',K,'Quadríceps,Glúteos','Adutores'),
  ex('agachamento-sumo-halter','Agachamento sumo com halter (Dumbbell Sumo Squat)',H,'Quadríceps,Adutores,Glúteos',''),
  ex('agachamento-peso-corporal','Agachamento com peso corporal (Bodyweight Squat)',PC,'Quadríceps','Glúteos'),
  ex('sissy-squat','Sissy squat (Sissy Squat)',PC,'Quadríceps',''),
  ex('agachamento-bulgaro','Agachamento búlgaro com halteres (Bulgarian Split Squat)',H,'Quadríceps,Glúteos','Adutores'),
  ex('agachamento-bulgaro-smith','Agachamento búlgaro no Smith (Smith Bulgarian Split Squat)',S,'Quadríceps,Glúteos','Adutores'),
  ex('lunges-halteres','Lunges com halteres (Dumbbell Lunge)',H,'Quadríceps,Glúteos','Adutores,Isquiotibiais'),
  ex('lunges-barra','Lunges com barra (Barbell Lunge)',B,'Quadríceps,Glúteos','Adutores'),
  ex('passada-andando','Passada a andar (Walking Lunge)',H,'Quadríceps,Glúteos','Isquiotibiais'),
  ex('lunges-smith','Lunges no Smith (Smith Machine Lunge)',S,'Quadríceps,Glúteos',''),
  ex('step-up','Step-up com halteres (Dumbbell Step-up)',H,'Quadríceps,Glúteos',''),
  ex('leg-press-45','Leg press 45º (Leg Press 45°)',MD,'Quadríceps,Glúteos','Adutores,Isquiotibiais'),
  ex('prensa-horizontal','Prensa horizontal (Seated Leg Press)',MP,'Quadríceps,Glúteos','Adutores'),
  ex('leg-press-unilateral','Leg press unilateral (Single-Leg Leg Press)',MD,'Quadríceps,Glúteos',''),
  ex('hack-squat','Hack squat (Hack Squat)',MD,'Quadríceps','Glúteos,Adutores'),
  ex('hack-squat-inverso','Hack squat inverso (Reverse Hack Squat)',MD,'Glúteos,Quadríceps','Isquiotibiais'),
  ex('pendulum-squat','Pendulum squat (Pendulum Squat)',MD,'Quadríceps','Glúteos'),
  ex('belt-squat','Belt squat (Belt Squat)',MD,'Quadríceps,Glúteos','Adutores'),
  ex('extensao-pernas','Extensão de pernas / cadeira extensora (Leg Extension)',MP,'Quadríceps',''),
  ex('extensao-pernas-unilateral','Extensão de pernas unilateral (Single-Leg Extension)',MP,'Quadríceps',''),

  // ── ISQUIOTIBIAIS ──
  ex('curl-femoral-sentado','Curl femoral sentado (Seated Leg Curl)',MP,'Isquiotibiais','Gémeos'),
  ex('curl-femoral-deitado','Curl femoral deitado (Lying Leg Curl)',MP,'Isquiotibiais','Gémeos'),
  ex('curl-femoral-pe','Curl femoral em pé (Standing Leg Curl)',MP,'Isquiotibiais',''),
  ex('peso-morto-romeno','Peso morto romeno (Romanian Deadlift)',B,'Isquiotibiais,Glúteos','Lombar'),
  ex('peso-morto-romeno-halteres','Peso morto romeno com halteres (Dumbbell RDL)',H,'Isquiotibiais,Glúteos','Lombar'),
  ex('peso-morto-romeno-smith','Peso morto romeno no Smith (Smith Machine RDL)',S,'Isquiotibiais,Glúteos','Lombar'),
  ex('peso-morto-pernas-rigidas','Peso morto pernas rígidas (Stiff-Leg Deadlift)',B,'Isquiotibiais','Glúteos,Lombar'),
  ex('peso-morto-sumo','Peso morto sumo (Sumo Deadlift)',B,'Glúteos,Quadríceps,Adutores','Isquiotibiais,Lombar,Trapézio'),
  ex('peso-morto-hex','Peso morto com barra hexagonal (Trap Bar Deadlift)',B,'Quadríceps,Glúteos','Isquiotibiais,Lombar,Trapézio'),
  ex('peso-morto-kettlebell','Peso morto com kettlebell (Kettlebell Deadlift)',K,'Glúteos,Isquiotibiais','Lombar'),
  ex('nordic-curl','Nordic curl (Nordic Hamstring Curl)',PC,'Isquiotibiais',''),

  // ── GLÚTEOS / ANCA ──
  ex('hip-thrust-barra','Hip thrust com barra (Barbell Hip Thrust)',B,'Glúteos','Isquiotibiais,Quadríceps'),
  ex('hip-thrust-maquina','Hip thrust máquina (Hip Thrust Machine)',MP,'Glúteos','Isquiotibiais'),
  ex('hip-thrust-smith','Hip thrust no Smith (Smith Machine Hip Thrust)',S,'Glúteos','Isquiotibiais'),
  ex('ponte-gluteos','Ponte de glúteos (Glute Bridge)',PC,'Glúteos','Isquiotibiais'),
  ex('gluteo-maquina','Glúteo kickback na máquina (Glute Kickback Machine)',MP,'Glúteos','Isquiotibiais'),
  ex('kickback-cabo','Kickback de glúteo no cabo (Cable Glute Kickback)',C,'Glúteos','Isquiotibiais'),
  ex('pull-through','Pull-through no cabo (Cable Pull-Through)',C,'Glúteos','Isquiotibiais,Lombar'),
  ex('kettlebell-swing','Kettlebell swing (Kettlebell Swing)',K,'Glúteos,Isquiotibiais','Lombar,Ombro frontal'),
  ex('adutores-maquina','Adutores na máquina (Hip Adduction Machine)',MP,'Adutores',''),
  ex('abdutores-maquina','Abdutores na máquina (Hip Abduction Machine)',MP,'Abdutores','Glúteos'),
  ex('abducao-cabo','Abdução da anca no cabo (Cable Hip Abduction)',C,'Abdutores','Glúteos'),
  ex('aducao-cabo','Adução da anca no cabo (Cable Hip Adduction)',C,'Adutores',''),

  // ── GÉMEOS ──
  ex('gemeos-pe','Gémeos em pé na máquina (Standing Calf Raise)',MP,'Gémeos',''),
  ex('gemeos-sentado','Gémeos sentado (Seated Calf Raise)',MD,'Gémeos',''),
  ex('gemeos-leg-press','Gémeos no leg press (Leg Press Calf Raise)',MD,'Gémeos',''),
  ex('gemeos-smith','Gémeos no Smith (Smith Machine Calf Raise)',S,'Gémeos',''),
  ex('gemeos-halteres','Gémeos com halteres (Dumbbell Calf Raise)',H,'Gémeos',''),
  ex('gemeos-peso-corporal','Gémeos com peso corporal (Bodyweight Calf Raise)',PC,'Gémeos',''),

  // ── ABDOMINAIS / CORE ──
  ex('crunch-maquina','Abdominal crunch máquina (Ab Crunch Machine)',MP,'Abdominais',''),
  ex('rotacao-tronco','Rotação de tronco na máquina (Torso Rotation Machine)',MP,'Oblíquos','Abdominais'),
  ex('crunch','Abdominal crunch (Crunch)',PC,'Abdominais',''),
  ex('crunch-cabo','Crunch no cabo de joelhos (Cable Crunch)',C,'Abdominais','Oblíquos'),
  ex('crunch-bicicleta','Crunch bicicleta (Bicycle Crunch)',PC,'Abdominais,Oblíquos',''),
  ex('prancha','Prancha (Plank)',PC,'Abdominais','Oblíquos,Ombro frontal'),
  ex('prancha-lateral','Prancha lateral (Side Plank)',PC,'Oblíquos','Abdominais,Abdutores'),
  ex('elevacao-pernas-suspenso','Elevação de pernas suspenso (Hanging Leg Raise)',PC,'Abdominais','Oblíquos,Antebraço'),
  ex('elevacao-joelhos-cadeira','Elevação de joelhos na cadeira romana (Captain\'s Chair Knee Raise)',PC,'Abdominais','Oblíquos'),
  ex('elevacao-pernas-deitado','Elevação de pernas deitado (Lying Leg Raise)',PC,'Abdominais',''),
  ex('russian-twist','Russian twist (Russian Twist)',PC,'Oblíquos','Abdominais'),
  ex('woodchopper','Lenhador no cabo (Cable Woodchopper)',C,'Oblíquos','Abdominais'),
  ex('pallof-press','Pallof press (Pallof Press)',C,'Oblíquos','Abdominais'),
  ex('roda-abdominal','Roda abdominal (Ab Wheel Rollout)',PC,'Abdominais','Costas,Ombro frontal'),
  ex('inclinacao-lateral','Inclinação lateral com halter (Dumbbell Side Bend)',H,'Oblíquos',''),
  ex('dead-bug','Dead bug (Dead Bug)',PC,'Abdominais',''),
  ex('mountain-climbers','Mountain climbers (Mountain Climber)',PC,'Abdominais','Ombro frontal,Quadríceps'),

  // ── CORPO INTEIRO / KETTLEBELL ──
  ex('power-clean','Power clean (Power Clean)',B,'Quadríceps,Glúteos,Trapézio','Isquiotibiais,Ombro frontal,Lombar'),
  ex('thruster','Thruster com barra (Barbell Thruster)',B,'Quadríceps,Ombro frontal','Glúteos,Tríceps'),
  ex('turkish-get-up','Turkish get-up (Turkish Get-Up)',K,'Ombro frontal,Abdominais','Glúteos,Oblíquos'),
  ex('clean-press-kb','Clean & press com kettlebell (Kettlebell Clean & Press)',K,'Ombro frontal,Glúteos','Tríceps,Isquiotibiais'),
];
