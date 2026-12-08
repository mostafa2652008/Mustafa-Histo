'use strict';

const SAMPLE_GROUPS = [{"id":"connective","title":"Connective tissue & cartilage","icon":"🧬","description":"النسيج الضام، الدهون، الغضاريف، والأوتار","ids":["m1","m2","m3","m4","m5","m6","m7","m8","m9","m10","m11","m12","m13","s1","s2","s3","s4","s5","s6","s7","s8","s9","s10","s11","s12","s13"]},{"id":"boneMuscle","title":"Bone & muscle","icon":"🦴","description":"العظم والأنسجة العضلية","ids":["m14","m15","m16","m17","m18","s14","s15","s16","s17","s18"]},{"id":"epithelium","title":"Epithelium","icon":"🧱","description":"أنواع الظهارة والخلايا الكأسية","ids":["m19","m20","m21","m22","m23","m24","m25","m26","m27","m28","s19","s20","s21","s22","s23","s24","s25","s26","s27","s28","x1","x2"]},{"id":"glands","title":"Glands & skin","icon":"🔬","description":"الغدد والجلد","ids":["m29","m30","m31","m32","m33","m34","s29","s30","s31","s32","s33","s34","m42","m43","s42","s43"]},{"id":"nervous","title":"Nervous tissue","icon":"🧠","description":"العقد العصبية والحبل الشوكي والمخيخ والأعصاب","ids":["m35","m36","m37","m38","m39","m40","m41","s35","s36","s37","s38","s39","s40","s41"]},{"id":"blood","title":"Vessels & blood","icon":"🩸","description":"الأوعية الدموية وخلايا الدم","ids":["m44","m45","m46","m47","m48","m49","m50","s44","s45","s46","s47","s48","s49","s50","x3","x4","x5","x6","x7","x8","x9"]},{"id":"cellComponents","title":"Cell components & ultrastructure","icon":"⚛️","description":"صور المونيتور الإلكترونية والتراكيب فائقة الدقة","ids":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]}];
const SAMPLE_MAP = new Map([...MICRO,...MONITOR].map(x=>[x.id,x]));
const HISTORY_KEY='histospot_attempts_v2';
const DRAFT_KEY='histospot_active_draft_v1';
const VISUAL_DUPLICATE_GROUPS={m23:'transitional',m24:'transitional',m27:'goblet',m28:'goblet',m29:'serous',m30:'serous',m31:'mucous',m32:'mucous',m33:'mixed',m34:'mixed'};
const ARABIC_NAMES={
 'Loose Connective Tissue':['نسيج ضام رخو'], 'Dense Irregular Connective Tissue':['نسيج ضام كثيف غير منتظم'],
 'Dense Regular Connective Tissue (Tendon)':['نسيج ضام كثيف منتظم','وتر'], 'Reticular Tissue':['نسيج ضام شبكي','نسيج شبكي'],
 'Mucous Connective Tissue':['نسيج ضام مخاطي'], 'Pigment Cells':['خلايا صبغية','خلايا ملونة'],
 'White Adipose Tissue':['نسيج دهني أبيض','نسيج شحمي أبيض'], 'White Fat Cells (H&E)':['خلايا دهنية بيضاء','خلايا شحمية بيضاء'],
 'White Fat Cells (Osmic Acid)':['خلايا دهنية بيضاء بصبغة حمض الأوزميك'], 'Fenestrated Elastic Connective Tissue':['نسيج ضام مرن مثقب'],
 'Hyaline Cartilage':['غضروف زجاجي','غضروف هياليني'], 'Elastic Cartilage':['غضروف مرن'], 'Fibrocartilage':['غضروف ليفي'],
 'Spongy Bone':['عظم إسفنجي'], 'Compact Bone (L.S)':['عظم كثيف قطاع طولي','عظم مضغوط قطاع طولي'],
 'Skeletal Muscle':['عضلة هيكلية','عضلة مخططة هيكلية'], 'Cardiac Muscle':['عضلة قلبية'], 'Smooth Muscle':['عضلة ملساء'],
 'Simple Columnar Epithelium':['ظهارة عمودية بسيطة','نسيج طلائي عمودي بسيط'], 'Pseudostratified Columnar Epithelium with Goblet Cells':['ظهارة عمودية كاذبة التطبق بخلايا كأسية'],
 'Stratified Squamous Non-Keratinized Epithelium':['ظهارة حرشفية مطبقة غير متقرنة'], 'Stratified Squamous Keratinized Epithelium':['ظهارة حرشفية مطبقة متقرنة'],
 'Stratified Columnar Epithelium':['ظهارة عمودية مطبقة'], 'Stratified Cuboidal Epithelium':['ظهارة مكعبة مطبقة'],
 'Transitional Epithelium (1)':['ظهارة انتقالية','نسيج طلائي انتقالي'], 'Transitional Epithelium (2)':['ظهارة انتقالية','نسيج طلائي انتقالي'],
 'Simple Squamous Epithelium':['ظهارة حرشفية بسيطة'], 'Simple Cuboidal Epithelium':['ظهارة مكعبة بسيطة'],
 'Goblet Cells (1)':['خلايا كأسية'], 'Goblet Cells (2)':['خلايا كأسية'], 'Serous Gland (1)':['غدة مصلية'], 'Serous Gland (2)':['غدة مصلية'],
 'Mucous Gland (1)':['غدة مخاطية'], 'Mucous Gland (2)':['غدة مخاطية'], 'Mixed Gland (1)':['غدة مختلطة'], 'Mixed Gland (2)':['غدة مختلطة'],
 'Autonomic Ganglia':['عقد عصبية ذاتية','عقد عصبية لاإرادية'], 'Cerebrospinal Ganglia':['عقد شوكية','عقد دماغية شوكية'],
 'Cerebellar Cortex':['قشرة المخيخ'], 'Gray Matter of Spinal Cord':['المادة الرمادية للحبل الشوكي'], 'White Matter of Spinal Cord':['المادة البيضاء للحبل الشوكي'],
 'Peripheral Nerve Trunk (L.S)':['جذع عصب طرفي قطاع طولي','قطاع طولي في عصب طرفي'], 'Lamellar Corpuscle':['جسيم صفائحي','جسيم باتشيني'],
 'Active Mammary Gland':['غدة لبنية نشطة','الغدة الثديية النشطة'], 'Skin':['الجلد'], 'Purkinje Fibers in the Heart Wall':['ألياف بوركنجي في جدار القلب'],
 'Large-Sized Artery':['شريان كبير'], 'Large-Sized Vein':['وريد كبير'], 'Blood of Amphibian':['دم البرمائيات'],
 'Blood of Tylopoda (Camel)':['دم الجمال','دم الإبل'], 'Monocyte':['خلية وحيدة','مونوسيت','مونوسايت'], 'Lymphocyte':['خلية ليمفاوية','خلية لمفاوية'],
 'RBCs of Mammals':['كرات الدم الحمراء للثدييات','كريات الدم الحمراء للثدييات'], 'RBCs of Camels':['كرات الدم الحمراء للجمال','كريات الدم الحمراء للإبل'],
 'RBCs of Birds':['كرات الدم الحمراء للطيور','كريات الدم الحمراء للطيور'], 'RBCs of Amphibians':['كرات الدم الحمراء للبرمائيات'],
 'Neutrophil':['خلية متعادلة','نيتروفيل'], 'Acidophil':['خلية حمضية','إيزينوفيل','ايوزينوفيل'], 'Basophil':['خلية قاعدية','بازوفيل'],
 "Melanin Pigment (1)":["صبغة الميلانين 1", "حبيبات الميلانين"],
 "Melanin Pigment (2)":["صبغة الميلانين 2"],
 "Hemosiderin":["الهيموسيديرين", "صبغة الهيموسيديرين"],
 "Glycogen":["الجليكوجين"],
 "Glycogen Inclusion":["تجمع الجليكوجين", "مشتملات الجليكوجين"],
 "Nucleus":["النواة"],
 "Mitochondria (1)":["الميتوكوندريا 1", "ميتوكندريا"],
 "Mitochondria (2)":["الميتوكوندريا 2"],
 "Rough Endoplasmic Reticulum (1)":["الشبكة الإندوبلازمية الخشنة 1"],
 "Rough Endoplasmic Reticulum (2)":["الشبكة الإندوبلازمية الخشنة 2"],
 "Smooth Endoplasmic Reticulum":["الشبكة الإندوبلازمية الملساء"],
 "Attached Ribosomes":["الريبوسومات المرتبطة"],
 "Free Ribosomes":["الريبوسومات الحرة"],
 "Golgi Apparatus":["جهاز جولجي"],
 "Lysosomes":["الجسيمات الحالّة", "الليسوسومات"],
 "Centriole":["الجسم المركزي", "المريكز"],
 "Cilia (1)":["الأهداب 1"],
 "Cilia (2)":["الأهداب 2"],
 "Microtubules":["الأنابيب الدقيقة"]
};
const ARABIC_LABELS={ 'Collagen fibers':['ألياف الكولاجين','ألياف كولاجينية'], 'Nuclei of fibroblasts (tendon cells)':['أنوية الخلايا الليفية','أنوية خلايا الوتر'], 'Interlobular connective tissue septum':['حاجز نسيج ضام بين الفصيصات','حاجز بين الفصيصات'], 'Chondrocytes':['الخلايا الغضروفية'], 'Trabeculae':['ترابيق العظم','الترابيق'], 'Endomysium':['الإندوميسيوم','غمد الليف العضلي'], 'Intercalated disc':['القرص المقحم','الأقراص المقحمة'], 'Spindle-shaped muscle fiber':['ليفة عضلية مغزلية','شكل مغزلي'], 'Peri-tendineum':['غمد الوتر','الغمد الخارجي للوتر'], 'Intertendineum':['الحواجز بين حزم الوتر','نسيج ضام بين حزم الوتر'], 'Muscle fibers':['الألياف العضلية'], 'Nucleus of muscle fiber':['نواة الليفة العضلية'], 'Goblet cell':['خلية كأسية','الخلايا الكأسية'], 'Basement membrane':['الغشاء القاعدي'] };
let currentTest=null, stations=[], answers={}, stationIndex=0, secLeft=25, timerId=null, paused=false, examFinished=false, lastResult=null;
const ANNOTATED_LABEL_TASKS={
 'v1':[
  {prompt:'Identify the thick pink bundles forming the main fibrous component of loose connective tissue.',answer:'Collagen fibers',aliases:['collagen fiber','collagen fibres','collagen fibre','ألياف الكولاجين'],page:2},
  {prompt:'Identify the fine, dark fibers running between the thicker bundles.',answer:'Elastic fibers',aliases:['elastic fibre','elastic fibres','elastic fiber','الألياف المرنة'],page:2},
  {prompt:'Name the ground-substance component marked as non-sulphated AGs.',answer:'Non-sulphated AGs',aliases:['non sulphated ags','non sulphated gags','non sulphated glycosaminoglycans','non sulfated gags','non sulfated ags','GAGs غير مكبرتة'],page:2},
  {prompt:'What are the dark oval structures representing the nuclei of the different connective-tissue cells?',answer:'Nuclei of connective tissue cells',aliases:['nuclei of all types of connective tissue cells','connective tissue cell nuclei','أنوية خلايا النسيج الضام'],page:2}
 ],
 'v2':[
  {prompt:'Name the outer connective-tissue sheath indicated around the tendon.',answer:'Peri-tendineum',aliases:['peritendineum','peri tendineum','peritendinous sheath','outer tendon sheath'],page:8},
  {prompt:'Name the connective-tissue partition between tendon bundles.',answer:'Intertendineum',aliases:['inter tendineum','intertendineal connective tissue','intertendinous septum'],page:8},
  {prompt:'Name the elongated dark nuclei arranged in rows between the tendon collagen bundles.',answer:'Nuclei of fibroblasts (tendon cells)',aliases:['fibroblast nuclei','nuclei of fibroblasts','nuclei of tendon cells','tendon cell nuclei','أنوية الخلايا الليفية'],page:8},
  {prompt:'Name the ground-substance material indicated in the tendon annotation.',answer:'Sulphated ground substance',aliases:['sulphated gs','sulfated ground substance','sulfated gs','sulphated g s','المادة الأساسية المكبرتة'],page:8},
  {prompt:'Name the thick fibers arranged in parallel bundles in tendon.',answer:'Collagen fibers arranged in bundles',aliases:['collagen fibers','collagen fibres arranged in bundles','collagen fiber bundles','ألياف الكولاجين مرتبة في حزم'],page:8}
 ],
 'v3':[
  {prompt:'Name the connective-tissue partition separating the white-fat lobules.',answer:'Interlobular connective tissue septum',aliases:['interlobular ct septum','interlobular septum','connective tissue septum','حاجز النسيج الضام بين الفصيصات'],page:20},
  {prompt:'Describe the marked white fat cell by the position and shape of its nucleus.',answer:'White fat cell with peripheral crescent-shaped nucleus',aliases:['peripheral crescent shaped nucleus','white adipocyte with peripheral nucleus','crescent shaped peripheral nucleus','خلية دهنية بنواة هلالية طرفية'],page:20},
  {prompt:'What are the groups of white fat cells separated by connective-tissue septa called?',answer:'Lobules',aliases:['fat lobules','adipose lobules','الفصيصات'],page:20}
 ],
 'v4':[
  {prompt:'Name the dense connective-tissue covering surrounding the cartilage.',answer:'Perichondrium',aliases:['الغشاء المحيط بالغضروف'],page:32},
  {prompt:'Name the immature cartilage-forming cells located near the perichondrium.',answer:'Chondroblasts',aliases:['chondroblast','الخلايا الغضروفية الأرومية'],page:32},
  {prompt:'Name the thin layer surrounding an individual chondrocyte in its lacuna.',answer:'Cartilage capsule',aliases:['capsule of cartilage cell','capsule','محفظة الخلية الغضروفية'],page:32},
  {prompt:'Name the mature cartilage cells shown in cell nests inside lacunae.',answer:'Chondrocytes (cell nests) in lacunae',aliases:['chondrocyte','chondrocytes','cell nest in lacunae','الخلايا الغضروفية داخل الفجوات'],page:32},
  {prompt:'Name the homogeneous matrix marked as containing chondroitin sulphates and type II collagen.',answer:'Homogeneous ground substance (chondroitin sulphates and type II collagen)',aliases:['homogeneous ground substance','ground substance','chondroitin sulphates and type ii collagen','homogeneous gs','المادة الأساسية المتجانسة'],page:32}
 ],
 'v5':[
  {prompt:'Name the branching bony plates forming the framework of spongy bone.',answer:'Trabeculae',aliases:['trabecula','trabecular bone plates','الترابيق العظمية'],page:41},
  {prompt:'Name the mature bone cells located inside lacunae.',answer:'Osteocytes in lacunae',aliases:['osteocyte in lacuna','osteocytes','الخلايا العظمية داخل الفجوات'],page:41},
  {prompt:'What is the tissue-filled space between the bony trabeculae called in the annotation?',answer:'Bone marrow',aliases:['marrow','نخاع العظم'],page:41},
  {prompt:'Name the cavities containing marrow between the trabeculae.',answer:'Bone marrow cavities',aliases:['marrow cavities','bone marrow spaces','تجاويف نخاع العظم'],page:41},
  {prompt:'Name the thin layers of bone matrix indicated at the upper edge of the image.',answer:'Bony lamellae',aliases:['bone lamellae','lamellae','الصفائح العظمية'],page:41}
 ],
 'v6':[
  {prompt:'Identify the long, cylindrical contractile units seen in longitudinal section.',answer:'Long cylindrical muscle fibers',aliases:['muscle fibers','muscle fibres','long cylindrical fibers','ألياف عضلية طويلة أسطوانية'],page:47},
  {prompt:'Name the alternating light and dark bands visible across skeletal muscle fibers.',answer:'Cross striations',aliases:['striations','cross striation','التخطيطات العرضية'],page:47},
  {prompt:'Name the delicate connective-tissue sheath surrounding an individual muscle fiber.',answer:'Endomysium',aliases:['الإندوميسيوم'],page:47},
  {prompt:'Describe the position and shape of the nuclei in a longitudinal skeletal muscle section.',answer:'Peripheral elongated oval nuclei',aliases:['peripheral nuclei','elongated peripheral nuclei','أنوية بيضاوية ممدودة طرفية'],page:47},
  {prompt:'Name the eosinophilic cytoplasm of a muscle fiber.',answer:'Sarcoplasm (acidophilic)',aliases:['sarcoplasm','acidophilic sarcoplasm','الساركوبلازم'],page:47},
  {prompt:'Name the fine contractile threads indicated within the muscle fibers.',answer:'Myofibrils',aliases:['myofibril','اللييفات العضلية'],page:47},
  {prompt:'Identify the muscle fibers shown in cross section.',answer:'Muscle fibers',aliases:['muscle fibres','skeletal muscle fibers','skeletal muscle fibres','الألياف العضلية'],page:47},
  {prompt:'Identify the nucleus of a muscle fiber in cross section.',answer:'Nucleus of muscle fiber',aliases:['muscle fiber nucleus','muscle fibre nucleus','peripheral nucleus of muscle fiber','نواة الليفة العضلية'],page:47}
 ],
 'v7':[
  {prompt:'Name the dark junction connecting adjacent cardiac muscle cells.',answer:'Intercalated disc',aliases:['intercalated disk','intercalated discs','القرص المقحم'],page:50},
  {prompt:'Name the delicate connective-tissue sheath between individual cardiac muscle fibers.',answer:'Endomysium',aliases:['الإندوميسيوم'],page:50},
  {prompt:'Describe the characteristic cardiac muscle fiber shown in the annotation.',answer:'Short cylindrical branching and anastomosing muscle fiber',aliases:['branching cardiac muscle fiber','short cylindrical branching fiber','anastomosing muscle fiber','ليفة عضلية قلبية متفرعة ومتصلة'],page:50},
  {prompt:'Name the centrally placed elongated nucleus indicated in the cardiac muscle cell.',answer:'Elongated central nucleus',aliases:['central elongated nucleus','cardiac muscle nucleus','نواة مركزية ممدودة'],page:50}
 ],
 'v8':[
  {prompt:'Name the characteristic shape of a smooth-muscle fiber in longitudinal section.',answer:'Spindle-shaped muscle fiber',aliases:['spindle shaped fiber','spindle shape','muscle fiber spindle shaped','ليفة عضلية مغزلية'],page:53},
  {prompt:'What is the shape and position of the nucleus in a smooth-muscle fiber?',answer:'Oval or football-shaped central nucleus',aliases:['oval central nucleus','football shaped central nucleus','central oval nucleus','نواة مركزية بيضاوية'],page:53},
  {prompt:'Name the dark structure indicated within an individual smooth-muscle fiber.',answer:'Nucleus of muscle fiber',aliases:['muscle fiber nucleus','nucleus','نواة الليفة العضلية'],page:53},
  {prompt:'What is the variation noted in the size of smooth-muscle fibers in cross section?',answer:'Unequal sizes of muscle fibers',aliases:['unequal muscle fiber sizes','different sizes of muscle fibers','اختلاف أحجام الألياف العضلية'],page:53},
  {prompt:'Describe the shape of the central nucleus in longitudinal smooth-muscle fibers.',answer:'Rod-shaped central nucleus',aliases:['rod shaped nucleus','elongated central nucleus','نواة مركزية عصوية'],page:53}
 ],
 'v9':[
  {prompt:'Name the hair-like apical projections on the epithelial surface.',answer:'Cilia',aliases:['cilia','الأهداب'],page:59},
  {prompt:'Name the mucus-secreting cell scattered among the columnar cells.',answer:'Goblet cell',aliases:['goblet cells','خلية كأسية'],page:59},
  {prompt:'Name the thin boundary between the epithelium and underlying connective tissue.',answer:'Basement membrane',aliases:['basal membrane','الغشاء القاعدي'],page:59},
  {prompt:'Describe the nuclei of the tall columnar cells as indicated.',answer:'Oval nuclei of tall cells',aliases:['oval nucleus of tall cell','oval nuclei','أنوية بيضاوية للخلايا الطويلة'],page:59},
  {prompt:'Describe the nuclei of the shorter cells that do not reach the free surface.',answer:'Spherical nuclei of short cells',aliases:['spherical nucleus of short cell','round nuclei of short cells','أنوية كروية للخلايا القصيرة'],page:59}
 ],
 'v10':[
  {prompt:'Describe the nuclei in the superficial squamous-cell layer.',answer:'Flat nuclei in superficial squamous cells',aliases:['flat nuclei in squamous cells','flattened superficial nuclei','أنوية مفلطحة في الخلايا الحرشفية السطحية'],page:62},
  {prompt:'Describe the cells and nuclei in the middle layer.',answer:'Polygonal cells with spherical nuclei',aliases:['spherical nuclei in polygonal cells','polygonal cells','خلايا متعددة الأضلاع ذات أنوية كروية'],page:62},
  {prompt:'Name the tissue underlying the stratified epithelium.',answer:'Connective tissue',aliases:['ct','النسيج الضام'],page:62},
  {prompt:'Name the thin boundary at the base of the epithelium.',answer:'Basement membrane',aliases:['basal membrane','الغشاء القاعدي'],page:62},
  {prompt:'Describe the cells and nuclei in the basal layer.',answer:'Columnar cells with oval basal nuclei',aliases:['oval nuclei in columnar cells in basal layer','basal columnar cells','خلايا عمودية ذات أنوية قاعدية بيضاوية'],page:62}
 ]
};
const LABEL_TASKS={
 'e1':[{prompt:"Identify the small electron-dense pigment granules visible in the cell.",answer:"Melanosomes",aliases:["melanosome", "melanin granules", "حبيبات الميلانين", "ميلانوسومات"],page:128}],
 'e2':[{prompt:"What is the dark pigment accumulated in these granules?",answer:"Melanin",aliases:["melanin pigment", "صبغة الميلانين", "الميلانين"],page:129}],
 'e3':[{prompt:"Name the iron-storage pigment granules shown in the cytoplasm.",answer:"Hemosiderin",aliases:["hemosiderin granules", "صبغة الهيموسيديرين", "هيموسيديرين"],page:130}],
 'e4':[{prompt:"What are the small electron-dense particles distributed in the cytoplasm?",answer:"Glycogen granules",aliases:["glycogen", "glycogen particles", "حبيبات الجليكوجين", "جليكوجين"],page:131}],
 'e5':[{prompt:"Name the stored carbohydrate forming the cytoplasmic inclusion.",answer:"Glycogen",aliases:["glycogen granules", "glycogen inclusion", "الجليكوجين"],page:132}],
 'e6':[{prompt:"Name the dense rounded body visible inside the nucleus.",answer:"Nucleolus",aliases:["nucleoli", "النوية"],page:133}],
 'e7':[{prompt:"What are the folds of the inner mitochondrial membrane called?",answer:"Cristae",aliases:["crista", "mitochondrial cristae", "الأعراف", "أعراف الميتوكوندريا"],page:134}],
 'e8':[{prompt:"What are the internal folds projecting from the mitochondrial inner membrane?",answer:"Cristae",aliases:["crista", "mitochondrial cristae", "الأعراف", "أعراف الميتوكوندريا"],page:135}],
 'e9':[{prompt:"Name the flattened membrane-bound compartments forming the rough endoplasmic reticulum.",answer:"Cisternae",aliases:["cisterna", "rough ER cisternae", "أكياس الشبكة الإندوبلازمية الخشنة", "الصهاريج"],page:136}],
 'e10':[{prompt:"Which particles are attached to the cytoplasmic surface of the rough ER?",answer:"Attached ribosomes",aliases:["ribosomes", "bound ribosomes", "الريبوسومات المرتبطة"],page:137}],
 'e11':[{prompt:"Name the membrane network that lacks attached ribosomes.",answer:"Smooth endoplasmic reticulum",aliases:["smooth ER", "الشبكة الإندوبلازمية الملساء"],page:138}],
 'e12':[{prompt:"What are the small dense particles attached to the ER membranes?",answer:"Attached ribosomes",aliases:["bound ribosomes", "ribosomes", "الريبوسومات المرتبطة"],page:139}],
 'e13':[{prompt:"What are the small particles dispersed freely in the cytoplasm called?",answer:"Free ribosomes",aliases:["free ribosome", "polyribosomes", "polysomes", "الريبوسومات الحرة"],page:140}],
 'e14':[{prompt:"Name the flattened stacks of membrane sacs forming the Golgi apparatus.",answer:"Golgi cisternae",aliases:["golgi cisterna", "golgi stacks", "أكياس جولجي", "صهاريج جولجي"],page:141}],
 'e15':[{prompt:"Name the membrane-bound digestive organelles visible in the cytoplasm.",answer:"Lysosomes",aliases:["lysosome", "الجسيمات الحالّة", "الليسوسومات"],page:142}],
 'e16':[{prompt:"What are the nine groups of three microtubules in a centriole called?",answer:"Microtubule triplets",aliases:["triplet microtubules", "ثلاثيات الأنابيب الدقيقة"],page:143}],
 'e17':[{prompt:"What is the microtubule-containing core of a cilium called?",answer:"Axoneme",aliases:["axonemal core", "الأكسونيم", "محور الهدب"],page:144}],
 'e18':[{prompt:"What is the central structural core of the cilium, typically showing a 9+2 arrangement?",answer:"Axoneme",aliases:["axonemal core", "9+2 axoneme", "الأكسونيم", "محور الهدب"],page:145}],
 'e19':[{prompt:"Name the hollow cytoskeletal elements shown in cross and longitudinal views.",answer:"Microtubules",aliases:["microtubule", "الأنابيب الدقيقة"],page:146}]
};
const LABEL_TASK_COUNT=Object.values(LABEL_TASKS).reduce((n,a)=>n+a.length,0)+Object.values(ANNOTATED_LABEL_TASKS).reduce((n,a)=>n+a.length,0);
function makeMonitorStation(sample, includeLabel=false){
 const base={...sample,hasLabel:!!includeLabel,labelOnly:false,sampleId:sample.id,labelPrompt:'',label:'',labelAliases:[],labelPage:null,labelTaskId:null};
 if(!includeLabel)return base;
 const tasks=LABEL_TASKS[sample.id]||[];
 const taskIndex=tasks.length?Math.floor(Math.random()*tasks.length):-1;
 const task=tasks[taskIndex]||{prompt:sample.labelPrompt,answer:sample.label,aliases:sample.labelAliases,page:sample.page};
 return {...base,hasLabel:true,labelPrompt:task.prompt,label:task.answer,labelAliases:task.aliases||sample.labelAliases||[],labelPage:task.page||sample.page,labelTaskId:taskIndex>=0?`${sample.id}-l${taskIndex+1}`:sample.id};
}
function chooseUniqueMicroscopeSamples(count){
 const picked=[],usedGroups=new Set();
 for(const s of shuffle(MICRO)){const group=VISUAL_DUPLICATE_GROUPS[s.id];if(group&&usedGroups.has(group))continue;picked.push(s);if(group)usedGroups.add(group);if(picked.length===count)break;}
 return picked;
}
function coverageMicroscopeSamples(formIndex){
 const picked=MICRO.filter((_,i)=>i%5===formIndex);
 if(formIndex===4&&picked.length===9)picked.push({...MICRO[0],id:`${MICRO[0].id}-review-repeat`,sampleId:MICRO[0].id,isCoverageRepeat:true});
 return picked;
}
function buildDepartmentStations(microSamples){
 const electronPool=MONITOR.filter(x=>x.sourceType==='electron');
 const slidePool=MONITOR.filter(x=>x.sourceType!=='electron');
 const selectedElectrons=shuffle(electronPool).slice(0,3);
 const selectedSlides=shuffle(slidePool).slice(0,7);
 const monitorOrder=shuffle([...selectedSlides,...selectedElectrons]);
 const labelIds=new Set(selectedElectrons.map(x=>x.id));
 const monitorStations=monitorOrder.map(x=>makeMonitorStation(x,labelIds.has(x.id)));
 return [...shuffle(microSamples),...monitorStations];
}

const $=id=>document.getElementById(id);

function escapeHtml(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function shuffle(list){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function view(name){['home','exam','results','bank','history'].forEach(v=>$(`${v}View`).classList.toggle('active',v===name));document.querySelector('.top-actions').classList.toggle('hide',name==='exam');if(name==='home')renderHome();if(name==='bank')renderBank();if(name==='history')renderHistory();window.scrollTo({top:0,behavior:'smooth'});}
function getHistory(){try{return JSON.parse(localStorage.getItem(HISTORY_KEY)||'[]')}catch{return []}}
function saveHistory(h){try{localStorage.setItem(HISTORY_KEY,JSON.stringify(h.slice(0,40)))}catch{}}
function sampleIdsForGroup(groupId){return SAMPLE_GROUPS.find(g=>g.id===groupId)?.ids||[];}

const EXAM_PRESETS=[
 {id:'mock',title:'محاكاة عشوائية',tag:'DEPARTMENT FORMAT',accent:'var(--mint)',description:'20 محطة بنفس التوزيعة المعتمدة: 10 Microscope + 10 Monitor، وثلاثة Labels فقط على ثلاث صور Monitor.',count:'20 محطة · 3 Labels',type:'mock'},
 ...Array.from({length:5},(_,i)=>({id:`coverage${i+1}`,title:`نموذج ${String.fromCharCode(65+i)}`,tag:`FORM ${String.fromCharCode(65+i)}`,accent:i===4?'var(--gold)':'var(--blue)',description:'نموذج محاكاة كامل: 10 صور Microscope و10 صور Monitor، مع 3 أسئلة Label موزعة على 3 صور شاشة فقط.',count:'20 محطة · 3 Labels',type:'coverage',part:i}))
];
const PRACTICE_PRESETS=[
 {id:'full',title:'جولة بنك العينات الكامل',tag:'STUDY MODE',accent:'var(--gold)',description:'راجع بنك الصور كاملًا: 50 Microscope و78 Monitor. هذا تدريب تغطية وليس محاكاة القسم.',count:'128 صورة'},
 {id:'labels',title:'معمل تدريب الـLabels',tag:'LABEL LAB',accent:'var(--violet)',description:`تدريب منفصل على Labels صور المونيتور، مع مراجعة إضافية للصور المشروحة.`,count:`${LABEL_TASK_COUNT} Label`}
];


function readDraft(){try{const d=JSON.parse(localStorage.getItem(DRAFT_KEY)||'null');if(!d||d.version!==1||!d.test||!Array.isArray(d.stations)||!d.stations.length||!Number.isInteger(d.stationIndex)||d.stationIndex<0||d.stationIndex>=d.stations.length)return null;return d;}catch{return null;}}
function clearDraft(){try{localStorage.removeItem(DRAFT_KEY);}catch{};renderResumeCard();}
function persistDraft(){
 if(!currentTest||examFinished||!stations.length)return;
 const d={version:1,test:{id:currentTest.id,title:currentTest.title,mode:currentTest.mode,description:currentTest.description},stations,answers,stationIndex,secLeft,timerEnabled:$('timerEnabled').checked,stationSeconds:Number($('stationSeconds').value)||25,savedAt:Date.now()};
 try{localStorage.setItem(DRAFT_KEY,JSON.stringify(d));}catch{}
}
function renderResumeCard(){
 const card=$('resumePanel');if(!card)return;const d=readDraft();
 if(!d){card.classList.add('hide');return;}
 card.classList.remove('hide');$('resumeSummary').textContent=`${d.test.title} · المحطة ${d.stationIndex+1} من ${d.stations.length} · آخر حفظ ${new Date(d.savedAt||Date.now()).toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})}`;
}
function resumeDraft(){
 const d=readDraft();if(!d)return;
 currentTest=d.test;stations=d.stations;answers=d.answers||{};stationIndex=d.stationIndex;secLeft=Number.isFinite(Number(d.secLeft))?Math.max(0,Number(d.secLeft)):(Number(d.stationSeconds)||25);examFinished=false;lastResult=null;
 $('timerEnabled').checked=!!d.timerEnabled;$('stationSeconds').value=String(d.stationSeconds||25);
 $('examMode').textContent=`${currentTest.title} · ${currentTest.description||''}`;
 if(currentTest.mode==='mock')$('examFormatRibbon').innerHTML='<span><b>10</b> Microscope</span><span><b>10</b> Monitor</span><span><b>3</b> Labels فقط</span>';
 else if(currentTest.mode==='labels')$('examFormatRibbon').innerHTML=`<span><b>${stations.length}</b> Label tasks</span><span>تدريب مستقل</span>`;
 else $('examFormatRibbon').innerHTML=`<span><b>${stations.length}</b> محطة تدريب</span><span>استكمال جلسة محفوظة</span>`;
 $('pauseBtn').textContent='إيقاف مؤقت';view('exam');renderStation();startTimer(true);persistDraft();
}
function exportBackup(){
 const payload={format:'HistoSpotBackup',version:1,exportedAt:new Date().toISOString(),history:getHistory()};
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='histospot-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
async function importBackup(file){
 if(!file)return;try{const payload=JSON.parse(await file.text());if(payload.format!=='HistoSpotBackup'||payload.version!==1||!Array.isArray(payload.history))throw new Error('ملف النسخة الاحتياطية غير معتمد.');
 const valid=payload.history.filter(x=>x&&Number.isFinite(Number(x.at))&&typeof x.title==='string'&&typeof x.mode==='string');
 if(!valid.length&&payload.history.length)throw new Error('لا توجد محاولات صالحة داخل الملف.');
 const merged=[...valid,...getHistory()];const seen=new Set();const unique=merged.filter(x=>{const k=`${x.at}|${x.title}|${x.mode}`;if(seen.has(k))return false;seen.add(k);return true;}).sort((a,b)=>Number(b.at)-Number(a.at));saveHistory(unique);renderHistory();alert(`تم استيراد ${valid.length} محاولة بنجاح.`);
 }catch(e){alert(e.message||'تعذر قراءة ملف النسخة الاحتياطية.');}
}

function renderHome(){
 $('microCount').textContent=MICRO.length;$('monitorCount').textContent=MONITOR.length;
 $('examOptions').innerHTML=EXAM_PRESETS.map((p,i)=>`<article class="card exam-card" style="--accent:${p.accent}"><div class="card-top"><span class="pill">${p.tag}</span><span class="mini-stats">${p.count}</span></div><div class="exam-number">${String(i+1).padStart(2,'0')}</div><h3>${p.title}</h3><p>${p.description}</p><div class="card-foot"><span class="mini-stats">كتابي · تصحيح مرن</span><button class="primary" data-start="${p.id}">ابدأ النموذج <span aria-hidden="true">←</span></button></div></article>`).join('');
 $('practiceOptions').innerHTML=PRACTICE_PRESETS.map(p=>`<article class="card practice-card" style="--accent:${p.accent}"><div class="card-top"><span class="pill">${p.tag}</span><span class="mini-stats">${p.count}</span></div><h3>${p.title}</h3><p>${p.description}</p><button class="secondary" data-start="${p.id}">ابدأ التدريب ←</button></article>`).join('');
 $('topicOptions').innerHTML=SAMPLE_GROUPS.map(g=>`<button class="card topic" data-topic="${g.id}"><span class="topic-icon">${g.icon}</span><span><b>${g.title}</b><small>${g.description}</small></span><span class="pill">${g.ids.length} عينة</span></button>`).join('');
 renderCoverage($('coverageChart'));renderMiniHistory($('homeHistory'));renderResumeCard();
}
function renderCoverage(el){
 const history=getHistory(),seen=new Set(history.flatMap(h=>h.seen||[])),seenLabels=new Set(history.flatMap(h=>h.seenLabels||[]));
 const groupsHtml=SAMPLE_GROUPS.map(g=>{const n=g.ids.filter(id=>seen.has(id)).length;const pct=Math.round(n/g.ids.length*100);return `<div class="coverage-row"><span class="name">${g.title}</span><div class="bar"><i style="width:${pct}%"></i></div><small>${n}/${g.ids.length}</small></div>`}).join('');
 const monitorSeen=[...seenLabels].filter(id=>!String(id).startsWith('annotated-')).length;
 const annotatedSeen=[...seenLabels].filter(id=>String(id).startsWith('annotated-')).length;
 const monitorPct=Math.round(monitorSeen/19*100),annotatedPct=Math.round(annotatedSeen/49*100);
 el.innerHTML=groupsHtml+`<div class="coverage-row"><span class="name">Monitor Labels</span><div class="bar"><i style="width:${monitorPct}%"></i></div><small>${monitorSeen}/19</small></div><div class="coverage-row"><span class="name">Annotated Label Review</span><div class="bar"><i style="width:${annotatedPct}%"></i></div><small>${annotatedSeen}/49</small></div>`;
}
function renderMiniHistory(el){const history=getHistory();if(!history.length){el.innerHTML='<div class="explain">لسه مفيش محاولات محفوظة. ابدأ أول امتحان عشان يظهر سجل أدائك هنا.</div>';return;}el.innerHTML=history.slice(0,5).map(h=>{const idPart=h.specTotal?`ID ${h.specCorrect}/${h.specTotal}<br>`:'';return `<div class="history-item"><span><b>${escapeHtml(h.title)}</b><br><small>${new Date(h.at).toLocaleString('ar-EG')}</small></span><b style="text-align:left">${idPart}<small>Labels ${h.labelCorrect}/${h.labelTotal}</small></b></div>`}).join('');}
function buildTest(presetId,topicId){
 let test;
 if(topicId){
  const g=SAMPLE_GROUPS.find(x=>x.id===topicId);
  const picked=g.ids.map(id=>SAMPLE_MAP.get(id)).filter(Boolean);
  test={id:`topic-${topicId}`,title:`مذاكرة مركزة · ${g.title}`,mode:'topic',stations:shuffle(picked.map(x=>x.type==='monitor'?makeMonitorStation(x,false):x)),description:`تدريب حسب الموضوع · ${g.description}`};
 }
 else if(presetId==='mock'){
  test={id:'mock',title:'محاكاة عشوائية مطابقة للقسم',mode:'mock',stations:buildDepartmentStations(chooseUniqueMicroscopeSamples(10)),description:'10 Microscope + 10 Monitor + 3 Labels فقط'};
 }
 else if(presetId==='full'){
  test={id:'full',title:'جولة بنك العينات الكامل',mode:'full',stations:[...shuffle(MICRO),...shuffle(MONITOR).map(x=>makeMonitorStation(x,false))],description:'تدريب تغطية للصور الـ128 · ليس محاكاة القسم'};
 }
 else if(presetId==='labels'){
  const tasks=[];
  for(const sample of MONITOR){
   (LABEL_TASKS[sample.id]||[]).forEach((task,i)=>tasks.push({...sample,id:`${sample.id}-label-${i+1}`,sampleId:sample.id,hasLabel:true,labelTaskId:`${sample.id}-l${i+1}`,labelPrompt:task.prompt,label:task.answer,labelAliases:task.aliases||[],labelPage:task.page||sample.page,labelOnly:true}));
  }
  for(const sample of ANNOTATED_LABEL_SAMPLES){
   (ANNOTATED_LABEL_TASKS[sample.id]||[]).forEach((task,i)=>tasks.push({...sample,id:`annotated-${sample.id}-label-${i+1}`,sampleId:sample.id,hasLabel:true,labelTaskId:`annotated-${sample.id}-l${i+1}`,labelPrompt:task.prompt,label:task.answer,labelAliases:task.aliases||[],labelPage:task.page||sample.page,labelOnly:true}));
  }
  test={id:'labels',title:'معمل تدريب الـLabels',mode:'labels',stations:shuffle(tasks),description:`${tasks.length} Label tasks · تشمل صور المونيتور ومراجعة الـLabels المشروحة`};
 }
 else if(presetId.startsWith('coverage')){
  const i=Number(presetId.replace('coverage',''))-1;
  let chunk=coverageMicroscopeSamples(i);
  const letter=String.fromCharCode(65+i);
  test={id:presetId,title:`محاكاة القسم · نموذج ${letter}`,mode:'mock',stations:buildDepartmentStations(chunk),description:'10 Microscope + 10 Monitor + 3 Labels فقط'};
 }
 return test;
}

function isDepartmentFormat(test){
 if(!test||test.mode!=='mock')return true;
 const micros=test.stations.filter(x=>x.type==='microscope');
 const monitors=test.stations.filter(x=>x.type==='monitor');
 const labelStations=test.stations.filter(x=>x.hasLabel);
 const labelsOnMonitor=labelStations.every(x=>x.type==='monitor'&&!!x.labelPrompt&&!!x.label);
 const distinctLabels=new Set(labelStations.map(x=>x.sampleId||x.id)).size;
 const uniqueStations=new Set(test.stations.map(x=>x.id)).size;
 return test.stations.length===20&&micros.length===10&&monitors.length===10&&labelStations.length===3&&labelsOnMonitor&&distinctLabels===3&&uniqueStations===20;
}
function startTest(presetId,topicId){
 clearInterval(timerId);clearDraft();
 currentTest=buildTest(presetId,topicId);if(!currentTest||!currentTest.stations.length)return;
 if(!isDepartmentFormat(currentTest)){alert('تعذر إنشاء نموذج مطابق للمواصفات. حاول بدء النموذج مرة أخرى.');return;}
 stations=currentTest.stations;answers={};stationIndex=0;examFinished=false;paused=false;lastResult=null;
 secLeft=Number($('stationSeconds').value)||25;
 $('examMode').textContent=`${currentTest.title} · ${currentTest.description}`;
 if(currentTest.mode==='mock')$('examFormatRibbon').innerHTML='<span><b>10</b> Microscope</span><span><b>10</b> Monitor</span><span><b>3</b> Labels فقط</span>';
 else if(currentTest.mode==='labels')$('examFormatRibbon').innerHTML=`<span><b>${stations.length}</b> Label tasks</span><span>تدريب مستقل</span>`;
 else if(currentTest.mode==='full')$('examFormatRibbon').innerHTML=`<span><b>${stations.length}</b> صورة</span><span>تغطية كاملة · Study mode</span>`;
 else $('examFormatRibbon').innerHTML=`<span><b>${stations.length}</b> محطة تدريب</span><span>مراجعة موضوعية · Study mode</span>`;
 $('pauseBtn').textContent='إيقاف مؤقت';$('pauseBtn').disabled=!$('timerEnabled').checked;
 view('exam');renderStation();startTimer();persistDraft();
}
function currentStation(){return stations[stationIndex]}
function currentAnswer(){const s=currentStation();if(!s)return null;if(!answers[s.id])answers[s.id]={specimen:'',label:'',idManual:null,labelManual:null};return answers[s.id];}
function storeInputs(){const s=currentStation();if(!s)return;const a=currentAnswer();a.specimen=s.labelOnly?'':$('specimenInput').value.trim();if(s.hasLabel)a.label=$('labelInput').value.trim();persistDraft();}
function renderStation(){
 const s=currentStation(),a=answers[s.id]||{specimen:'',label:''};
 $('stationCounter').textContent=`Station ${String(stationIndex+1).padStart(2,'0')} / ${stations.length}`;
 $('progressFill').style.width=`${Math.round(stationIndex/stations.length*100)}%`;
 $('stationType').textContent=s.labelOnly?'LABEL PRACTICE':(s.type==='microscope'?'MICROSCOPE':(s.hasLabel?'MONITOR · LABEL':'MONITOR · IDENTIFICATION'));
 $('pageRef').textContent=`SOURCE PAGE · ${s.page}`;
 $('stationImage').src=s.img;$('stationImage').alt='Histology sample image';
 $('stationPhase').textContent=s.labelOnly?'LABEL IDENTIFICATION':(s.hasLabel?'SPECIMEN + LABEL IDENTIFICATION':(s.type==='monitor'?'MONITOR SPECIMEN IDENTIFICATION':'MICROSCOPE SPECIMEN IDENTIFICATION'));
 $('stationHelper').textContent=s.labelOnly?'اكتب اسم التركيب المطلوب من صورة الـMonitor. هذه محطة تدريب مستقلة للـLabels.':(s.hasLabel?'اكتب اسم العينة، ثم أجب عن سؤال الـLabel لهذه الصورة.':(s.type==='monitor'?'هذه صورة Monitor. المطلوب تحديد اسم العينة فقط.':'هذه صورة من الميكروسكوب. المطلوب تحديد اسم العينة فقط.'));
 $('specimenTask').classList.toggle('hide',!!s.labelOnly);$('specimenInput').value=a.specimen||'';$('labelInput').value=a.label||'';
 $('labelTask').classList.toggle('hide',!s.hasLabel);$('labelPrompt').textContent=s.labelPrompt||'';
 $('questionTitle').textContent=s.labelOnly?'Identify the labelled structure':(s.hasLabel?'Identify the specimen + Label':'Identify the specimen');
 $('pageRef').textContent=s.labelPage?`SAMPLE P. ${s.page} · LABEL NOTES P. ${s.labelPage}`:`SOURCE PAGE · ${s.page}`;
 $('labelTask').classList.toggle('label-spotlight',!!s.hasLabel);
 if(!s.labelOnly)$('specimenInput').focus({preventScroll:true});else $('labelInput').focus({preventScroll:true});updateProgress();
}

function updateProgress(){$('progressFill').style.width=`${Math.round((stationIndex)/stations.length*100)}%`;}
function startTimer(keepTime=false){clearInterval(timerId);paused=false;const enabled=$('timerEnabled').checked;$('pauseBtn').disabled=!enabled;if(!keepTime)secLeft=Number($('stationSeconds').value)||25;updateTimer();persistDraft();if(!enabled){$('timer').textContent='— —';return;}timerId=setInterval(()=>{if(paused)return;secLeft--;updateTimer();persistDraft();if(secLeft<=0){clearInterval(timerId);nextStation(true);}},1000);}
function updateTimer(){$('timer').textContent=`00:${String(Math.max(0,secLeft)).padStart(2,'0')}`;$('timer').classList.toggle('urgent',secLeft<=5);}
function nextStation(auto=false){storeInputs();if(stationIndex>=stations.length-1){finishTest();return;}stationIndex++;renderStation();startTimer();if(auto)$('examHint').textContent='انتهى وقت المحطة السابقة، تم الانتقال تلقائيًا.';else $('examHint').textContent='الإجابة محفوظة. انتقلت إلى المحطة التالية.';}
function skipStation(){if(!currentStation())return;$('specimenInput').value='';$('labelInput').value='';storeInputs();nextStation(false);}
function finishTest(){if(examFinished)return;storeInputs();clearInterval(timerId);examFinished=true;clearDraft();$('progressFill').style.width='100%';lastResult=calculateResults();saveAttempt(lastResult);renderResults();view('results');}

function norm(v){
 return String(v||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,'').replace(/\u0640/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')
  .replace(/&/g,' and ').replace(/\bgrey\b/g,'gray').replace(/\bfib(?:er|re)s?\b/g,'fiber').replace(/\bdisk\b/g,'disc')
  .replace(/\bct\b/g,'connective tissue').replace(/\bl\s*\.\s*s\b/g,'longitudinal section').replace(/\bls\b/g,'longitudinal section')
  .replace(/\brbcs\b/g,'red blood cells').replace(/\brbc\b/g,'red blood cell')
  .replace(/\bnon keratinised\b/g,'non keratinized').replace(/\bkeratinised\b/g,'keratinized')
  .replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ');
}
function levenshtein(a,b){
 const m=a.length,n=b.length;if(Math.abs(m-n)>4)return Math.max(m,n);
 const dp=Array.from({length:m+1},()=>new Array(n+1).fill(0));for(let i=0;i<=m;i++)dp[i][0]=i;for(let j=0;j<=n;j++)dp[0][j]=j;
 for(let i=1;i<=m;i++){for(let j=1;j<=n;j++){const cost=a[i-1]===b[j-1]?0:1;dp[i][j]=Math.min(dp[i-1][j]+1,dp[i][j-1]+1,dp[i-1][j-1]+cost);if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])dp[i][j]=Math.min(dp[i][j],dp[i-2][j-2]+1);}}
 return dp[m][n];
}
function gradeAnswer(value,expected,aliases=[]){
 const input=norm(value);if(!input)return {status:'blank',distance:null,matched:''};
 const options=[expected,...aliases].map(norm).filter(Boolean);if(options.includes(input))return {status:'correct',distance:0,matched:expected,reason:'مطابقة مباشرة أو صيغة بديلة معتمدة.'};
 let best={distance:999,ratio:0,matched:''};
 for(const option of options){const a=input.replace(/ /g,''),b=option.replace(/ /g,'');const d=levenshtein(a,b),ratio=1-d/Math.max(a.length,b.length,1);if(ratio>best.ratio)best={distance:d,ratio,matched:option};}
 const inputTokens=input.split(' '),matchedTokens=best.matched.split(' ');
 // Auto-accept only small spelling errors inside matching words. Do not auto-accept a
 // different key descriptor (e.g. Regular vs Irregular) merely because the whole phrase is similar.
 let tokenSafe=inputTokens.length===matchedTokens.length;
 if(tokenSafe){
  for(let i=0;i<inputTokens.length;i++){
   if(inputTokens[i]===matchedTokens[i])continue;
   const d=levenshtein(inputTokens[i],matchedTokens[i]);
   const n=Math.min(inputTokens[i].length,matchedTokens[i].length);
   const ratio=1-d/Math.max(inputTokens[i].length,matchedTokens[i].length,1);
   if(d>Math.min(2,Math.max(1,Math.floor(n*.14)))||ratio<.84){tokenSafe=false;break;}
  }
 }
 if(tokenSafe&&best.ratio>=.88)return {status:'correct',distance:best.distance,matched:best.matched,reason:'تم قبول اختلاف إملائي بسيط داخل الكلمات مع الحفاظ على المصطلح المميز.'};
 if(best.ratio>=.76)return {status:'review',distance:best.distance,matched:best.matched,reason:'الإجابة قريبة من المصطلح؛ راجعها يدويًا حتى لا تُظلم بسبب الإملاء أو اختلاف مصطلح أساسي.'};
 return {status:'wrong',distance:best.distance,matched:best.matched,reason:'لا توجد مطابقة قريبة كافية مع الاسم أو البدائل المسجلة.'};
}
function itemGrade(s,a,field){const value=a[field]||'';const expected=field==='specimen'?s.name:s.label;const aliases=field==='specimen'?[...(s.aliases||[]),...(ARABIC_NAMES[s.name]||[])]:[...(s.labelAliases||[]),...(ARABIC_LABELS[s.label]||[])];const result=gradeAnswer(value,expected,aliases);const manual=a[field==='specimen'?'idManual':'labelManual'];if(manual!==null&&manual!==undefined)return {...result,status:manual?'correct':'wrong',manual:true};return result;}
function calculateResults(){let idCorrect=0,idPending=0,labelCorrect=0,labelPending=0,idTotal=0,labelTotal=0;const entries=[];for(const s of stations){const a=answers[s.id]||{specimen:'',label:''};let id={status:'notasked'};if(!s.labelOnly){id=itemGrade(s,a,'specimen');idTotal++;if(id.status==='correct')idCorrect++;if(id.status==='review')idPending++;}let lab=null;if(s.hasLabel){lab=itemGrade(s,a,'label');labelTotal++;if(lab.status==='correct')labelCorrect++;if(lab.status==='review')labelPending++;}entries.push({s,a,id,label:lab});}return {idCorrect,idPending,idTotal,labelCorrect,labelPending,labelTotal,entries,at:Date.now()};}
function saveAttempt(result){const history=getHistory(),idScore=result.idCorrect,totalId=result.idTotal,labels=result.labelTotal;const attempt={at:Date.now(),title:currentTest.title,mode:currentTest.mode,earned:idScore,possible:totalId,specCorrect:idScore,specTotal:totalId,labelCorrect:result.labelCorrect,labelTotal:labels,pending:result.idPending+result.labelPending,seen:[...new Set(stations.map(x=>x.sampleId||x.id))],seenLabels:[...new Set(stations.filter(x=>x.labelTaskId).map(x=>x.labelTaskId))]};history.unshift(attempt);saveHistory(history);}
function statusClass(status){return status==='correct'?'good':status==='review'?'review':'bad';}
function statusText(g){if(!g||g.status==='notasked')return 'غير مطلوب';if(g.manual)return g.status==='correct'?'تم اعتمادها صحيحة يدويًا':'تم اعتمادها خطأ يدويًا';return g.status==='correct'?'مقبولة':g.status==='review'?'تحتاج مراجعة':g.status==='blank'?'بدون إجابة':'غير مطابقة';}
function renderResults(){
 $('resultHeading').textContent=currentTest.mode==='mock'?'انتهى نموذج المحاكاة':'انتهت جلسة التدريب';
 lastResult=calculateResults();$('specScore').textContent=lastResult.idTotal?`${lastResult.idCorrect}/${lastResult.idTotal}`:'—';$('labelScore').textContent=lastResult.labelTotal?`${lastResult.labelCorrect}/${lastResult.labelTotal}`:'—';$('pendingScore').textContent=String(lastResult.idPending+lastResult.labelPending);
 const resolved=lastResult.idCorrect+lastResult.labelCorrect;const pending=lastResult.idPending+lastResult.labelPending;$('resultSummary').textContent=`${currentTest.title}: تم قبول ${resolved} إجابة، وهناك ${pending} إجابة قريبة تحتاج مراجعتك. الأخطاء الواضحة معروضة بشكل منفصل.`;
 $('reviewList').innerHTML=lastResult.entries.map(({s,a,id,label},i)=>{
  const item=s.labelOnly?'':`<div class="answer-result"><small>اسم العينة · ${statusText(id)}</small><b>${escapeHtml(a.specimen||'بدون إجابة')}</b><br><span style="color:#9eb0c9">المعتمد: ${escapeHtml(s.name)}</span>${id.reason?`<div class="explain">${escapeHtml(id.reason)}</div>`:''}${a.specimen?makeOverride(s.id,'specimen',id):''}</div>`;
  const lab=s.hasLabel?`<div class="answer-result"><small>Label · ${statusText(label)}</small><b>${escapeHtml(a.label||'بدون إجابة')}</b><br><span style="color:#9eb0c9">المعتمد: ${escapeHtml(s.label)}</span>${label.reason?`<div class="explain">${escapeHtml(label.reason)}</div>`:''}${a.label?makeOverride(s.id,'label',label):''}</div>`:'';
  const idStatus=s.labelOnly?'':`<span class="status ${id.status==='correct'?'good':id.status==='review'?'review':'bad'}">${statusText(id)}</span>`;
  return `<article class="review-card"><img src="${s.img}" alt="" loading="lazy" decoding="async"><div class="review-content"><h4>${String(i+1).padStart(2,'0')}. ${s.labelOnly?'Label drill':' '+(s.type==='microscope'?'Microscope':'Monitor')} · ${escapeHtml(s.name)}</h4>${idStatus}<div class="answers-line">${item}${lab}</div><div class="explain">مرجع الملف: صفحة ${s.page}${s.labelPage?` · ملاحظات الـLabel: صفحة ${s.labelPage}`:''}</div></div></article>`;
 }).join('');
}
function makeOverride(id,field,g){if(g.status==='correct'&&!g.manual)return '';const isManual=g.manual?`<button class="secondary" data-reset="${id}" data-field="${field}">إلغاء التعديل</button>`:'';return `<div class="review-buttons"><button class="primary" data-decision="yes" data-id="${id}" data-field="${field}">اعتبرها صحيحة</button><button class="danger" data-decision="no" data-id="${id}" data-field="${field}">اعتبرها خطأ</button>${isManual}</div>`;}
function updateManual(id,field,decision){if(!answers[id])return;const key=field==='specimen'?'idManual':'labelManual';answers[id][key]=decision;renderResults();syncLatestAttempt();}
function syncLatestAttempt(){if(!lastResult)return;const h=getHistory();if(!h.length)return;h[0].specCorrect=lastResult.idCorrect;h[0].labelCorrect=lastResult.labelCorrect;h[0].pending=lastResult.idPending+lastResult.labelPending;h[0].earned=lastResult.idCorrect+lastResult.labelCorrect;saveHistory(h);}
function toCsv(){if(!lastResult)return;const rows=[['Station','Type','Expected specimen','Your specimen answer','Specimen status','Expected label','Your label answer','Label status','Source page']];lastResult.entries.forEach((x,i)=>rows.push([i+1,x.s.type,x.s.name,x.a.specimen,statusText(x.id),x.s.label||'',x.a.label||'',x.label?statusText(x.label):'',x.s.page]));const csv='\ufeff'+rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n');const blob=new Blob([csv],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='histospot-result.csv';a.click();URL.revokeObjectURL(url);}

function renderBank(){const filter=$('bankFilter').value||'all',query=norm($('bankSearch').value||'');let samples=[...MICRO,...MONITOR];if(filter==='microscope'||filter==='monitor')samples=samples.filter(x=>x.type===filter);else if(filter!=='all')samples=samples.filter(x=>SAMPLE_GROUPS.find(g=>g.id===filter)?.ids.includes(x.id));if(query)samples=samples.filter(s=>norm(s.name).includes(query)||norm((s.aliases||[]).join(' ')).includes(query)||norm((ARABIC_NAMES[s.name]||[]).join(' ')).includes(query));$('bankCount').textContent=`${samples.length} SPECIMENS`;$('bankGrid').innerHTML=samples.map(s=>{const tasks=LABEL_TASKS[s.id]||[];const labelDetails=s.type==='monitor'?`<details style="margin-top:7px"><summary style="font-size:11px;color:var(--gold);cursor:pointer">مراجعة سؤال الـLabel</summary><div class="explain">${tasks.map((t,i)=>`<p><b>${i+1}. ${escapeHtml(t.prompt)}</b><br>الإجابة: ${escapeHtml(t.answer)} · صفحة ${t.page}</p>`).join('')}</div></details>`:'';return `<article class="card bank-item"><img src="${s.img}" alt="" loading="lazy" decoding="async"><div class="bank-copy"><b>${escapeHtml(s.name)}</b><small>${s.type==='microscope'?'Microscope':(s.sourceType==='electron'?'Monitor · Electron micrograph':(s.sourceType==='paired-slide'?'Monitor · paired slide':'Monitor · additional slide'))} · PDF page ${s.page}</small>${labelDetails}</div></article>`}).join('')||'<p class="explain">لا توجد نتائج مطابقة.</p>';}
function renderHistory(){renderCoverage($('historyCoverage'));renderMiniHistory($('fullHistory'));}
function resetHome(){clearInterval(timerId);view('home');}

// Navigation and controls
for(const b of document.querySelectorAll('[data-view]'))b.addEventListener('click',()=>view(b.dataset.view));
$('examOptions').addEventListener('click',e=>{const b=e.target.closest('[data-start]');if(b)startTest(b.dataset.start);});
$('practiceOptions').addEventListener('click',e=>{const b=e.target.closest('[data-start]');if(b)startTest(b.dataset.start);});
$('topicOptions').addEventListener('click',e=>{const b=e.target.closest('[data-topic]');if(b)startTest(null,b.dataset.topic);});
$('moveBtn').addEventListener('click',()=>nextStation(false));$('skipBtn').addEventListener('click',skipStation);
$('specimenInput').addEventListener('input',storeInputs);$('labelInput').addEventListener('input',storeInputs);
$('specimenInput').addEventListener('keydown',e=>{if(e.key==='Enter'){if(currentStation()?.hasLabel)$('labelInput').focus();else nextStation(false);}});$('labelInput').addEventListener('keydown',e=>{if(e.key==='Enter')nextStation(false);});
$('pauseBtn').addEventListener('click',()=>{if(!$('timerEnabled').checked)return;paused=!paused;$('pauseBtn').textContent=paused?'استئناف':'إيقاف مؤقت';persistDraft();});
$('finishBtn').addEventListener('click',()=>{if(confirm('إنهاء الامتحان الآن وعرض الإجابات الحالية؟'))finishTest();});
$('reviewList').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.decision){updateManual(b.dataset.id,b.dataset.field,b.dataset.decision==='yes');}if(b.dataset.reset){const a=answers[b.dataset.reset];if(a)a[b.dataset.field==='specimen'?'idManual':'labelManual']=null;renderResults();syncLatestAttempt();}});
$('retrySame').addEventListener('click',()=>{const prev=currentTest;startTest(prev.id.startsWith('topic-')?null:prev.id,prev.id.startsWith('topic-')?prev.id.replace('topic-',''):null);});
$('homeFromResult').addEventListener('click',resetHome);$('downloadCsv').addEventListener('click',toCsv);
$('bankSearch').addEventListener('input',renderBank);$('bankFilter').addEventListener('change',renderBank);
$('clearHistory').addEventListener('click',()=>{if(confirm('هل تريد مسح سجل المحاولات والتغطية المحفوظة على هذا الجهاز؟')){saveHistory([]);renderHistory();}});
$('resumeDraftBtn').addEventListener('click',resumeDraft);
$('discardDraftBtn').addEventListener('click',()=>{if(confirm('حذف الجلسة غير المكتملة؟'))clearDraft();});
$('exportBackup').addEventListener('click',exportBackup);
$('importBackupBtn').addEventListener('click',()=>$('importBackupFile').click());
$('importBackupFile').addEventListener('change',e=>{importBackup(e.target.files?.[0]);e.target.value='';});
$('timerEnabled').addEventListener('change',()=>{if($('examView').classList.contains('active')){clearInterval(timerId);startTimer();}});

renderHome();

if('serviceWorker' in navigator && location.protocol!=='file:'){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
