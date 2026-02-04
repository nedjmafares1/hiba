// دالة لإنشاء حقول إدخال المصفوفة بناءً على عدد الحالات (Nb)
function generateMatrix() {
    const nb = document.getElementById('nbStates').value; // جلب عدد الحالات من خانة الإدخال
    const grid = document.getElementById('matrixGrid'); // تحديد العنصر الذي سيحتوي على الجدول
    grid.innerHTML = ''; // مسح أي خلايا قديمة موجودة
    grid.style.gridTemplateColumns = `repeat(${nb}, 1fr)`; // تنسيق الجدول ليكون بعدد أعمدة يساوي Nb

    for (let i = 0; i < nb * nb; i++) { // حلقة تكرارية لإنشاء خلايا المصفوفة (Nb x Nb)
        let input = document.createElement('input'); // إنشاء عنصر إدخال جديد
        input.type = 'number'; // تحديد نوع الإدخال كرقـم
        input.className = 'matrix-input'; // إضافة كلاس للتنسيق
        input.value = (i % (parseInt(nb) + 1) === 0) ? 1 : 0; // وضع قيمة افتراضية (مصفوفة الوحدة)
        grid.appendChild(input); // إضافة الخلية إلى واجهة المستخدم
    }
    document.getElementById('matrix-section').classList.remove('hidden'); // إظهار قسم المصفوفة للمستخدم
}

// دالة الحساب الرئيسية المنبثقة من الخوارزمية على السبورة
function calculateMarkov() {
    const nb = parseInt(document.getElementById('nbStates').value); // تحويل عدد الحالات لرقم صحيح
    const inputs = document.querySelectorAll('.matrix-input'); // جلب كل قيم المصفوفة المدخلة
    const piTText = document.getElementById('piT').value; // جلب نص التوزيع الابتدائي π(t)
    const k = parseInt(document.getElementById('timeK').value); // جلب اللحظة الزمنية المستهدفة K
    const t = parseInt(document.getElementById('timeT').value); // جلب اللحظة الزمنية الابتدائية t
    
    // تحويل نص التوزيع π(t) إلى مصفوفة أرقام (Array)
    let pi = piTText.split(',').map(Number); 

    // تحويل مدخلات واجهة المستخدم إلى مصفوفة ثنائية الأبعاد (2D Array)
    let matrix = [];
    for (let i = 0; i < nb; i++) {
        matrix[i] = []; // إنشاء سطر جديد في المصفوفة
        for (let j = 0; j < nb; j++) {
            matrix[i][j] = parseFloat(inputs[i * nb + j].value); // تحويل القيمة النصية لرقم عشري
        }
    }

    // حساب عدد الخطوات (K - t) كما هو موضح في السبورة
    let steps = k - t; 
    let currentPi = [...pi]; // أخذ نسخة من التوزيع الابتدائي للبدء بالحساب

    // حلقة تكرارية لحساب التوزيع عند كل خطوة زمنية (ضرب الشعاع في المصفوفة)
    for (let s = 0; s < steps; s++) {
        let nextPi = new Array(nb).fill(0); // إنشاء مصفوفة فارغة للنتائج الجديدة
        for (let j = 0; j < nb; j++) { // المرور على الأعمدة
            for (let i = 0; i < nb; i++) { // المرور على الصفوف
                nextPi[j] += currentPi[i] * matrix[i][j]; // تطبيق قانون الضرب: π(next) = π(current) * P
            }
        }
        currentPi = nextPi; // تحديث التوزيع الحالي بالنتيجة الجديدة للخطوة التالية
    }

    // عرض النتيجة النهائية في واجهة المستخدم
    const resDiv = document.getElementById('result'); // تحديد مكان عرض النتيجة
    const formattedResult = currentPi.map(n => n.toFixed(3)).join(', '); // تنسيق الأرقام لثلاث خانات عشرية
    resDiv.innerHTML = `النتيجة عند اللحظة K=${k} هي: <br> <strong>π(K) = [${formattedResult}]</strong>`; // طباعة النتيجة النهائية
}