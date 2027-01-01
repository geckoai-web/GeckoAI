// Glossary tooltips: one small "?" in the top-right corner of each box that uses technical terms.
// Hover, focus or tap the "?" to read short explanations of every term in that box. i18n.js calls clear()/add() around a language switch.
// Entry: [English pattern, Chinese pattern, English tip, Chinese tip]. Patterns are case-sensitive regex sources.
(() => {
  const T = [
    // ---- Computer vision & software ----
    ["YOLO(?:-OBB)?", "YOLO(?:-OBB)?", "\"You Only Look Once\": a family of real-time object-detection neural networks that find and classify every object in an image in a single pass.", "「You Only Look Once」：一系列即時物件偵測神經網路，只看一次影像就能找出並分類其中所有物件。"],
    ["OBB", "OBB", "Oriented bounding box: a detection box that can rotate to follow a tilted object, instead of staying axis-aligned.", "旋轉框（Oriented Bounding Box）：可以跟著物件角度旋轉的偵測框，而不是固定水平/垂直。"],
    ["OCR", "OCR", "Optical character recognition: reading printed text such as serial numbers or IDs from an image.", "光學字元辨識：從影像中讀出印刷文字，例如序號或編號。"],
    ["IoU", "IoU", "Intersection over Union: overlap between two boxes divided by their combined area. 1.0 means a perfect match, 0 means no overlap.", "交併比：兩個框重疊的面積除以兩者合併的面積。1.0 代表完全吻合，0 代表沒有重疊。"],
    ["golden(?:-template| template| comparison| reference| package)?", "黃金樣板(?:比對|包)?", "A golden template is a known-good reference sample. Each new product is compared against it to find missing, extra or shifted parts.", "黃金樣板是一個已確認合格的標準樣本。每個新產品都與它比對，找出缺件、多件或偏移。"],
    ["CLI", "CLI", "Command-line interface: the program is run by typed commands or scripts instead of a graphical window, so other systems can automate it.", "命令列介面：用指令或腳本執行程式，而非圖形視窗，方便其他系統自動化呼叫。"],
    ["GUI", "GUI", "Graphical user interface: the windowed app with buttons and images that people operate directly.", "圖形使用者介面：有按鈕和影像、讓人直接操作的視窗程式。"],
    ["exit codes?|--fail-exit-code", "結束碼|--fail-exit-code", "A number a program returns when it finishes (0 = success). A script or MES can read it to decide whether to stop the line.", "程式結束時回傳的數字（0 = 成功）。腳本或 MES 可以讀取它，決定是否停線。"],
    ["[Ww]atch mode", "監看模式", "The program keeps watching a folder and automatically processes each new image as soon as it arrives.", "程式持續監看一個資料夾，每當有新影像進來就自動處理。"],
    ["MES", "MES", "Manufacturing Execution System: the factory software that tracks work orders, stations and production records on the shop floor.", "製造執行系統：在產線上追蹤工單、工作站與生產紀錄的工廠軟體。"],
    ["epochs?", "epoch", "One full pass of the training algorithm over the whole dataset. Models are usually trained for tens to hundreds of epochs.", "訓練演算法完整看過一次全部資料集稱為一個 epoch。模型通常要訓練數十到數百個 epoch。"],
    ["[Ii]nference", "推論", "Running a trained model on new images to get predictions, as opposed to training it.", "用訓練好的模型對新影像做預測，相對於「訓練」。"],
    ["[Cc]onfidence(?: values?| scores?)?", "信心值", "The model's own score (0–1) for how sure it is about a detection. Detections below a threshold are discarded.", "模型對某個偵測結果的把握程度（0–1）。低於門檻值的偵測會被捨棄。"],
    ["[Kk]eyframe interpolation", "關鍵影格內插", "You label an object on a few key frames and the software fills in the boxes for the frames in between.", "只在幾個關鍵影格上標註物件，軟體自動補上中間影格的框。"],
    ["[Pp]erspective correction|correct perspective", "透視校正", "Warping a photo taken at an angle so it looks as if shot straight on, giving every image the same geometry.", "把斜拍的照片拉正，看起來像正面拍攝，讓每張影像有一致的幾何。"],
    ["[Bb]ackground cut(?:ting)?", "背景裁切", "Finding the board in the photo and removing everything around it, so later steps only see the product.", "在照片中找出板子並去掉周圍背景，讓後續步驟只處理產品本身。"],
    ["[Hh]eatmaps?", "熱圖", "A colour-coded map showing where something happens most often, here which panel positions fail repeatedly.", "用顏色深淺表示發生頻率的圖，這裡用來顯示拼板中哪些位置反覆不良。"],
    ["PCBA", "PCBA", "Printed circuit board assembly: a circuit board with its components already soldered on.", "印刷電路板組裝：已經焊上元件的電路板。"],
    ["[Pp]anel(?= of 28)|28-piece panel", "拼板", "Many small boards manufactured together on one large board, which is separated into pieces later.", "多片小電路板連在一張大板上一起生產，之後再分板切開。"],
    ["OpenCV", "OpenCV", "A widely used open-source library for image processing and computer vision.", "廣泛使用的開源影像處理與電腦視覺函式庫。"],
    ["PySide6", "PySide6", "The official Python binding for Qt 6, used to build native desktop applications.", "Qt 6 官方的 Python 綁定，用來開發原生桌面應用程式。"],
    ["OpenPyXL", "OpenPyXL", "A Python library for reading and writing Excel .xlsx files.", "讀寫 Excel .xlsx 檔案的 Python 函式庫。"],
    ["Matplotlib", "Matplotlib", "The standard Python library for drawing charts and plots.", "Python 最常用的繪圖函式庫。"],
    // ---- Production monitoring ----
    ["WIP", "在製品", "Work in progress: units that have started production but are not finished yet.", "在製品（WIP）：已開始生產但還沒完成的產品。"],
    ["IE(?= standard| headcount| tolerance|,| settings| and|\\b)", "IE(?= |、|與|）)", "Industrial engineering: the team that sets standard times, staffing and line balance.", "工業工程：負責制定標準工時、人力配置與產線平衡的部門。"],
    ["TE(?=,| need|\\b)", "TE(?=、| 是| ?品| )", "Test engineering: the team responsible for test stations, test programs and failure analysis.", "測試工程：負責測試站、測試程式與失敗分析的部門。"],
    ["[Ss]tandard time", "標準工時", "The time an operation should take under normal conditions, set by IE and used to judge if a station is slow.", "在正常條件下一個作業應花的時間，由 IE 制定，用來判斷工作站是否過慢。"],
    ["[Rr]oute (?:history|stages?|records?|progress)", "途程", "The ordered list of stations each unit must pass through, from start to packing.", "每個產品從投入到包裝必須依序經過的工作站清單。"],
    ["DUT", "DUT", "Device under test: the unit currently being tested at a station.", "待測物（Device Under Test）：正在測試站上測試的產品。"],
    ["[Ww]ork orders?", "工單", "A production order: which model to build, how many, and by when.", "生產指令：要生產哪個機種、數量多少、何時完成。"],
    ["[Uu]tili[sz]ation", "稼動率", "The share of available time that people or machines are actually producing.", "人員或機台在可用時間中實際在生產的比例。"],
    ["[Bb]ottlenecks?", "瓶頸", "The slowest station in the line; it limits the output of the whole line.", "產線中最慢的工作站，它決定了整條線的產出上限。"],
    ["[Ll]inear projection|[Ll]inear forecasts?", "線性推估|線性預測", "Extending the current output rate in a straight line to estimate where the shift will end up.", "用目前的產出速度直線外推，估計到下班時的產量。"],
    // ---- Simulation / TopoForge ----
    ["[Tt]opology optimi[sz](?:ation|er)", "拓撲最佳化", "An algorithm that decides where material should go inside a design space so the part is as stiff as possible for a given amount of material.", "一種演算法：在設計空間內決定材料該放在哪裡，讓零件在固定材料量下盡可能剛硬。"],
    ["STLs?", "STL", "A common 3D-printing file format that describes a part's surface as a mesh of triangles.", "常見的 3D 列印檔案格式，用三角形網格描述零件表面。"],
    ["FEA", "FEA", "Finite element analysis: the part is split into many small elements and the physics equations are solved numerically to get displacement and stress.", "有限元素分析：把零件切成許多小元素，以數值方法求解力學方程，得到位移與應力。"],
    ["SIMP", "SIMP", "Solid Isotropic Material with Penalization: the classic topology-optimization method. Each element gets a density from 0 to 1, and intermediate densities are penalized.", "SIMP（帶懲罰的實心等向性材料法）：經典的拓撲最佳化方法。每個元素有 0 到 1 的密度，中間密度會被懲罰。"],
    ["degrees of freedom|DOF", "自由度", "The number of unknowns the FEA solver has to find. Every node can move in x, y and z, so DOF ≈ 3 × number of nodes. More DOF means a finer model and a slower solve.", "FEA 求解器要算出的未知數數量。每個節點可在 x、y、z 三個方向移動，所以自由度 ≈ 節點數 × 3。自由度越多，模型越精細、求解也越慢。"],
    ["[Ll]oad cases?|[Mm]ulti-load-case", "載重工況", "One loading scenario, e.g. arm horizontal or servo stall. The part must survive all of them, so each is solved separately in every iteration.", "一種受力情境，例如手臂水平或伺服馬達堵轉。零件必須在所有工況下都安全，所以每次迭代都會分別求解每一個工況。"],
    ["[Ii]terations?", "迭代", "One round of the optimization loop: solve FEA, compute sensitivities, filter, then update every element's density. It repeats until the design stops changing.", "最佳化迴圈的一輪：求解 FEA、計算敏感度、濾波，再更新每個元素的密度。重複直到設計不再變化。"],
    ["[Ss]afety factor", "安全係數", "Material strength divided by the actual stress. 2 means the part could take twice the load before yielding.", "材料強度除以實際應力。2 代表零件可以承受兩倍負載才會降伏。"],
    ["(?<!-)yield(?! a)", "降伏強度|降伏", "The stress at which a material starts to deform permanently.", "材料開始產生永久變形時的應力。"],
    ["AMG", "AMG", "Algebraic multigrid: solves a coarse version of the problem to speed up convergence on the fine one. Used here as a preconditioner.", "代數多重網格法：先解問題的粗略版本，加速精細版本的收斂。這裡用作預條件器。"],
    ["CG", "CG|共軛梯度法", "Conjugate gradient: an iterative method for solving huge, sparse, symmetric systems of equations like FEA stiffness matrices.", "共軛梯度法：一種迭代法，用來求解像 FEA 剛性矩陣這類巨大、稀疏、對稱的方程組。"],
    ["[Pp]recondition(?:ed|er)", "預條件", "Transforming the equations so the iterative solver converges in far fewer steps.", "先轉換方程組，讓迭代求解器用更少步數收斂。"],
    ["[Vv]ox(?:el(?:s|ize|ization|izer)?|elized)|re-voxelized", "體素(?:化)?", "A small cube, the 3D version of a pixel. The part is represented as a grid of voxels for FEA.", "小立方體，相當於 3D 版的像素。零件以體素網格表示來做 FEA。"],
    ["[Cc]ompliances?", "柔度", "How much the part deflects under its loads (the inverse of stiffness). The optimizer minimizes it.", "零件在負載下的變形程度（剛性的倒數）。最佳化器的目標就是把它降到最低。"],
    ["[Ss]ensitivit(?:y|ies)", "敏感度", "How much the objective would change if one element's density changed. It tells the optimizer where material matters.", "某個元素密度改變時目標函數會變多少，告訴最佳化器哪裡的材料最重要。"],
    ["[Dd]ensity filter", "密度濾波", "Averaging densities over nearby elements to prevent checkerboard patterns and ribs thinner than the printer can make.", "把附近元素的密度取平均，避免棋盤格現象與比印表機能印的更細的肋條。"],
    ["OC update", "OC 更新", "Optimality criteria: a fast update rule that moves each element's density toward where it is most useful, within a move limit.", "最佳準則法：快速的更新規則，在移動量限制內把每個元素密度往最有用的方向調整。"],
    ["[Mm]arching cubes", "[Mm]arching cubes", "An algorithm that turns a 3D density grid into a smooth triangle surface.", "把 3D 密度網格轉成三角形表面的演算法。"],
    ["Taubin(?: smoothing)?", "Taubin", "A mesh-smoothing method that removes the stair steps of voxels without shrinking the part.", "一種網格平滑方法，可去除體素階梯又不會讓零件縮小。"],
    ["booleaned|[Bb]oolean", "布林運算", "Combining two solids by union, difference or intersection. Here the new shape is intersected with the original part.", "以聯集、差集或交集合併兩個實體。這裡是把新形狀與原始零件取交集。"],
    ["[Ww]atertight", "水密", "A closed mesh with no holes or gaps, so inside and outside are well defined. Required for printing and boolean operations.", "沒有破洞或縫隙的封閉網格，內外界線明確，列印與布林運算都需要。"],
    ["[Mm]ating (?:surfaces?|faces?)", "配合面", "Surfaces that touch another part, such as servo pockets or shaft holes. Their exact dimensions must not change.", "與其他零件接觸的表面，例如伺服馬達槽或軸孔，精確尺寸不能改變。"],
    ["[Rr]igid-body (?:modes?|rotation|load distribution)", "剛體模態|剛體旋轉|剛體載重", "Motions where the whole part moves without deforming: 3 translations and 3 rotations.", "零件整體移動而不變形的運動：3 個平移與 3 個旋轉。"],
    ["[Ss]parse (?:K|matrix)", "稀疏 K|稀疏矩陣", "A matrix that is mostly zeros. FEA stiffness matrices are sparse because each node only connects to its neighbours.", "大部分元素為零的矩陣。FEA 剛性矩陣是稀疏的，因為每個節點只與鄰近節點相連。"],
    ["[Ss]ingularit(?:y|ies)", "奇異點", "Sharp corners and point supports where the computed stress grows without limit as the mesh gets finer, so peak values there are not meaningful.", "尖角或點支撐處，網格越細算出的應力越大，因此該處的峰值沒有意義。"],
    ["[Nn]eutral axis", "中性軸", "The line inside a bent beam where material is neither stretched nor compressed; material near it does little work.", "樑彎曲時既不受拉也不受壓的那條線，靠近它的材料貢獻很小。"],
    ["[Tt]orsion", "抗扭|扭轉", "Twisting load. Closed box sections resist twisting far better than open ones.", "扭轉負載。封閉箱形截面的抗扭能力遠優於開口截面。"],
    ["[Cc]levis", "U 形夾", "A U-shaped fork that holds a pin, forming a hinge joint.", "夾住銷軸、形成鉸鏈的 U 形叉。"],
    ["[Cc]antilever(?! hooks)", "懸臂(?!卡勾)", "A beam fixed at one end and free at the other.", "一端固定、另一端自由的樑。"],
    ["Heaviside projection", "Heaviside 投影", "A step that pushes grey intermediate densities to clean 0 or 1, giving a crisper design.", "把灰色中間密度推向乾淨的 0 或 1，讓設計更清楚。"],
    ["[Oo]verhang", "懸垂", "Part surfaces that hang over empty space; past about 45° they need print supports.", "懸空在空氣上方的表面，超過約 45° 就需要列印支撐。"],
    ["[Ii]sotropic", "等向性", "Same properties in every direction. Printed parts are not: they are weaker between layers.", "各方向性質相同。列印件並非如此，層與層之間較弱。"],
    ["CalculiX", "CalculiX", "A free, open-source FEA solver that can use tetrahedral meshes for more accurate local stresses.", "免費開源的 FEA 求解器，可使用四面體網格得到更準確的局部應力。"],
    ["CAE", "CAE", "Computer-aided engineering: simulation software such as FEA used to check designs.", "電腦輔助工程：用來驗證設計的模擬軟體，例如 FEA。"],
    ["[Gg]enerative-design", "衍生式設計", "Software that automatically proposes part shapes from loads and constraints.", "依據負載與限制條件自動提出零件形狀的軟體。"],
    ["LLM|local-LLM", "LLM", "Large language model: an AI that understands and writes text. Here it runs locally, so part data never leaves the computer.", "大型語言模型：能理解與撰寫文字的 AI。這裡在本機執行，零件資料不會離開電腦。"],
    ["Ollama", "Ollama", "A tool for running open-source language models locally on your own computer.", "在自己電腦上執行開源語言模型的工具。"],
    ["three\\.js", "three\\.js", "A JavaScript library for drawing interactive 3D graphics in the browser.", "在瀏覽器中繪製互動式 3D 圖形的 JavaScript 函式庫。"],
    ["PETG", "PETG", "A tough 3D-printing plastic, stronger and less brittle than PLA.", "一種韌性好的 3D 列印塑膠，比 PLA 更強、更不易脆裂。"],
    ["[Ss]tall(?: torque)?(?= \\(| 2| twists| under)", "堵轉", "The maximum torque a servo produces when it is blocked and cannot turn, the worst-case load on the arm.", "伺服馬達被卡住無法轉動時產生的最大扭矩，是手臂的最差負載。"],
    // ---- Bionic tail: mechanics ----
    ["[Tt]endons?", "拉線", "A thin cable pulled by a motor to bend the tail, like the tendons in an animal.", "由馬達拉動、讓尾巴彎曲的細線，就像動物的肌腱。"],
    ["[Aa]ntagonistic", "拮抗", "Working in pairs that oppose each other: when one tendon pulls, its partner on the other side releases.", "成對互相對抗：一側拉線收緊時，另一側的拉線放鬆。"],
    ["pitch/yaw|pitch and yaw", "俯仰/偏擺|俯仰與偏擺", "Pitch is bending up and down; yaw is bending left and right.", "俯仰是上下彎曲，偏擺是左右彎曲。"],
    ["[Hh]ard stops", "硬限位", "Physical faces that block motion at a set angle so joints cannot over-bend.", "在設定角度處擋住運動的實體面，避免關節過度彎曲。"],
    ["Dyneema(?:/UHMWPE)?", "Dyneema(?:/UHMWPE)?", "An ultra-high-molecular-weight polyethylene fibre: extremely strong and light, with very little stretch.", "超高分子量聚乙烯纖維：極強、極輕，伸長量很小。"],
    ["creeps?(?! sheath)", "潛變", "Slow permanent stretching under constant load, so tendons gradually lose tension.", "在持續負載下緩慢的永久伸長，使拉線逐漸變鬆。"],
    ["[Bb]acklash", "背隙", "Play or slack in a drive: the motor turns a little before the output starts to move.", "傳動中的間隙：馬達轉了一點，輸出端才開始動。"],
    ["[Pp]re-tension", "預張力", "Tension applied to the tendons before any motion, to take up slack.", "運動前先施加在拉線上的張力，用來消除鬆弛。"],
    ["PTFE(?: sheaths?| sleeves?)?", "PTFE(?: 線管| 套管)?", "A low-friction plastic (Teflon) tube that guides a tendon, like a bicycle brake-cable housing.", "低摩擦的鐵氟龍管，用來引導拉線，類似自行車煞車線的外管。"],
    ["[Pp]ulleys?", "滑輪", "A grooved wheel on the servo that winds one tendon in while letting its partner out.", "裝在伺服馬達上的溝槽輪，收一條拉線的同時放出另一條。"],
    ["[Hh]orns?(?=[- ]keyed| to the|\\.)|metal horn", "舵盤", "The plate or arm fixed to a servo's output shaft, which other parts bolt onto.", "固定在伺服馬達輸出軸上的盤或臂，其他零件鎖在上面。"],
    ["[Ss]erial-bus servos", "串列匯流排伺服馬達", "Smart servos that share one data line; each has an ID and reports position, load and temperature.", "共用一條資料線的智慧伺服馬達，每顆有自己的 ID，並回報位置、負載與溫度。"],
    ["STS3215", "STS3215", "A Feetech serial-bus servo with metal gears and position/temperature/load feedback.", "Feetech 的串列匯流排伺服馬達，金屬齒輪，可回報位置、溫度與負載。"],
    ["[Ss]nap-fit|[Cc]antilever hooks", "卡扣|懸臂卡勾", "A plastic hook that flexes and clicks into place, so parts join without screws.", "會彎曲並「喀」一聲卡住的塑膠勾，零件不用螺絲就能結合。"],
    ["CSG", "CSG", "Constructive solid geometry: building a 3D model by adding and subtracting simple shapes in code.", "建構實體幾何：在程式中以簡單形狀的加減組合出 3D 模型。"],
    ["STEP model", "STEP 模型", "A standard, exact CAD file format shared between CAD programs, often provided by part manufacturers.", "CAD 程式之間通用的標準精確 CAD 格式，零件廠商常提供。"],
    ["[Rr]igged|[Rr]ig\\b", "綁定骨架", "Adding a skeleton of bones to a 3D model so it can be posed and animated.", "為 3D 模型加入骨架，讓它可以擺姿勢與做動畫。"],
    // ---- Bionic tail: electronics ----
    ["ESP32-S3(?:-WROOM-1)?", "ESP32-S3(?:-WROOM-1)?", "A dual-core microcontroller from Espressif with built-in Wi-Fi and Bluetooth, and native USB.", "樂鑫的雙核心微控制器，內建 Wi-Fi、藍牙與原生 USB。"],
    ["USB-C PD|PD trigger|PD (?:source|input|power bank)", "USB-C PD|PD 誘騙", "USB Power Delivery: a USB-C charger negotiates a higher voltage (here 12 V). A PD trigger chip asks the power bank for it.", "USB 供電協定：USB-C 電源可協商較高電壓（這裡是 12 V），由 PD 誘騙晶片向行動電源提出要求。"],
    ["[Hh]alf-duplex", "半雙工", "One wire carries data both ways, but only one direction at a time, so the board switches between send and receive.", "一條線雙向傳資料，但同一時間只能單向，所以電路板要在傳送與接收間切換。"],
    ["TTL", "TTL", "Simple logic-level serial signalling (0 V / 3.3–5 V) used between chips.", "晶片之間使用的簡單邏輯電位序列訊號（0 V / 3.3–5 V）。"],
    ["UART", "UART", "The microcontroller's serial port hardware that sends and receives bytes one bit at a time.", "微控制器的序列埠硬體，一個位元一個位元地收發資料。"],
    ["DC-DC|5 V buck", "DC-DC|降壓", "A switching regulator that efficiently converts one voltage to a lower one (12 V → 5 V).", "切換式穩壓器，有效率地把高電壓轉成低電壓（12 V → 5 V）。"],
    ["LDO", "LDO", "Low-dropout regulator: a simple, quiet linear regulator, here making 3.3 V for the ESP32.", "低壓差穩壓器：簡單、低雜訊的線性穩壓器，這裡提供 ESP32 的 3.3 V。"],
    ["Schottky", "蕭特基", "A diode with a low voltage drop, used here so two power sources can feed one rail without back-feeding.", "壓降很低的二極體，這裡讓兩個電源能供給同一電源軌又不會互相逆灌。"],
    ["pull-ups/pull-downs", "上拉/下拉", "Resistors that hold a signal at a known high or low level when nothing is driving it.", "在沒有訊號驅動時，把訊號固定在已知高或低電位的電阻。"],
    ["KiCad", "KiCad", "Free, open-source software for drawing schematics and designing PCBs.", "免費開源的電路圖與 PCB 設計軟體。"],
    ["JLCPCB", "JLCPCB", "A PCB manufacturer that also solders components onto the boards.", "PCB 製造商，也提供元件焊接組裝服務。"],
    ["SMT", "SMT", "Surface-mount technology: small components placed and reflow-soldered onto the board surface by machine.", "表面黏著技術：由機器把小元件放到板面並回焊。"],
    ["BOM", "BOM", "Bill of materials: the list of every component on the board, with part numbers and quantities.", "物料清單：電路板上所有元件的清單，含料號與數量。"],
    ["CPL", "CPL", "Component placement list: the position and rotation of every part, used by the pick-and-place machine.", "元件座標檔：每個元件的位置與角度，供打件機使用。"],
    ["[Ff]ootprints?", "封裝", "The copper pad pattern on the PCB that a component is soldered to.", "PCB 上供元件焊接的銅墊圖形。"],
    ["GND pour", "GND 鋪銅", "A large copper area connected to ground, lowering noise and resistance.", "連接到接地的大面積銅箔，可降低雜訊與阻抗。"],
    ["[Tt]elemetry", "遙測", "Live data the servos report back: position, temperature, load and voltage.", "伺服馬達即時回傳的資料：位置、溫度、負載與電壓。"],
    ["[Jj]og mode", "微動模式", "Moving each servo in small manual steps, used here to straighten and tension the tail.", "以小步手動移動每顆伺服馬達，這裡用來把尾巴拉直並張緊。"],
    ["[Dd]aisy-chained", "菊鏈", "Devices connected one after another on the same cable, each passing the bus on to the next.", "裝置在同一條線上一個接一個串接，匯流排依序傳下去。"],
    ["E-stop", "緊急停止", "Emergency stop: a button that immediately cuts power to the motors.", "緊急停止：立即切斷馬達電源的按鈕。"],
    ["[Ff]lash(?! over| in place|ing| the)|flash\\)", "快閃記憶體", "Non-volatile memory on the microcontroller that stores the firmware and saved settings.", "微控制器上的非揮發性記憶體，存放韌體與設定。"]
  ];

  const SKIP = "script,style,pre,code,svg,video,dialog,button,nav,h1,h2,.chips,.tag,.btn,.brand,.crumb,.eyebrow,.case-no,.badge,.shot,.footer,.files,.demo-table,.np-row,.next-project,.ref-title,.stats strong,.kpis strong,.gl,.gl-tip";
  // A "box" gets one "?" in its top-right corner listing every term inside it. The nearest matching ancestor wins,
  // so small card grids (.kpis, .pipe-flow, .impl …) count as one box, and loose text falls back to its chapter.
  const BOX = [
    ".kpis", ".stats", ".facts", ".arch", ".pipe-flow", ".pipeline", ".flow4", ".impl", ".front-ends", ".alert-table", ".table-scroll",
    ".tldr", ".decisions > article", ".personas", ".challenges", ".work-card", ".stack", ".process",
    ".ref-cards", ".ref-steps", ".ref-highlights", ".callout", ".mgr", ".hw", ".phone-shots", ".gallery",
    "figure:not(.gallery *, .hw *, .phone-shots *)",
    ".learn", ".ticks", ".value-list", ".note", ".next", ".case-head", ".hero-copy", ".section-head", ".about-body", ".contact",
    ".ref-text", ".chapter-body", "section", "main",
  ].join(",");
  const compiled = { en: null, zh: null };
  const build = (lang) => {
    const i = lang === "zh" ? 1 : 0;
    const parts = T.map((t, k) => `(?<g${k}>${t[i]})`);
    return new RegExp(`(?<![A-Za-z0-9_-])(?:${parts.join("|")})(?![A-Za-z0-9_])`, "g");
  };

  let tip, current, hideTimer;
  const ensureTip = () => {
    if (tip) return tip;
    tip = document.createElement("div");
    tip.className = "gl-tip";
    tip.id = "gl-tip";
    tip.setAttribute("role", "tooltip");
    tip.addEventListener("mouseenter", () => clearTimeout(hideTimer));
    tip.addEventListener("mouseleave", () => hideSoon());
    document.body.appendChild(tip);
    return tip;
  };
  const show = (el) => {
    clearTimeout(hideTimer);
    const t = ensureTip();
    if (current !== el) {
      t.replaceChildren(...el._terms.map(([term, text]) => {
        const row = document.createElement("p");
        const b = document.createElement("b");
        b.textContent = term;
        row.append(b, document.createTextNode(text));
        return row;
      }));
      current = el;
      el.setAttribute("aria-describedby", "gl-tip");
    }
    t.classList.add("on");
    t.scrollTop = 0;
    const r = el.getBoundingClientRect(), w = t.offsetWidth, h = t.offsetHeight;
    const x = Math.min(Math.max(8, r.right - w), innerWidth - w - 8);
    let y = r.bottom + 8;
    if (y + h > innerHeight - 8) y = Math.max(8, r.top - h - 8);
    t.style.left = `${x}px`;
    t.style.top = `${y}px`;
  };
  const hide = () => { clearTimeout(hideTimer); if (tip) tip.classList.remove("on"); current = null; };
  const hideSoon = () => { clearTimeout(hideTimer); hideTimer = setTimeout(hide, 180); };

  const clear = () => {
    document.querySelectorAll(".gl").forEach((g) => g.remove());
    document.querySelectorAll(".gl-host").forEach((h) => h.classList.remove("gl-host"));
    hide();
  };

  const add = (lang) => {
    const key = lang === "zh" ? "zh" : "en";
    const re = compiled[key] || (compiled[key] = build(key));
    const tipIdx = key === "zh" ? 3 : 2;
    const root = document.querySelector("main");
    if (!root) return;
    const boxes = new Map(); // box element -> Map(termIndex -> matched text)
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.textContent.trim() && !n.parentElement.closest(SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
    });
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const box = node.parentElement.closest(BOX) || root;
      if (!boxes.has(box)) boxes.set(box, new Map());
      const seen = boxes.get(box);
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(node.textContent))) {
        const k = Object.keys(m.groups).find((g) => m.groups[g] !== undefined);
        const idx = +k.slice(1);
        if (!seen.has(idx)) seen.set(idx, m[0]);
      }
    }
    boxes.forEach((terms, box) => {
      if (!terms.size) return;
      if (getComputedStyle(box).position === "static") box.classList.add("gl-host");
      const g = document.createElement("gl-q");
      g.className = "gl";
      g.tabIndex = 0;
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", key === "zh" ? `名詞解釋（${terms.size} 個）` : `Explain ${terms.size} term${terms.size > 1 ? "s" : ""}`);
      g._terms = [...terms].map(([idx, text]) => [text, T[idx][tipIdx]]);
      if (box.querySelector(":scope > .d-no")) g.classList.add("gl-shift");
      box.appendChild(g);
    });
  };

  document.addEventListener("mouseover", (e) => { const g = e.target.closest?.(".gl"); if (g) show(g); });
  document.addEventListener("mouseout", (e) => { if (e.target.closest?.(".gl")) hideSoon(); });
  document.addEventListener("focusin", (e) => { const g = e.target.closest?.(".gl"); if (g) show(g); });
  document.addEventListener("focusout", (e) => { if (e.target.closest?.(".gl")) hideSoon(); });
  document.addEventListener("click", (e) => {
    const g = e.target.closest?.(".gl");
    if (g) { e.preventDefault(); e.stopPropagation(); show(g); }
    else if (!e.target.closest?.(".gl-tip")) hide();
  }, true);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") hide(); });
  addEventListener("scroll", () => { if (tip && !tip.matches(":hover")) hide(); }, { passive: true });

  window.__glossary = { add, clear };
})();
