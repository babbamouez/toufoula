// قاعدة بيانات مصغرة للمستخدمين وصلاحياتهم
// role: "central" (إدارة مركزية - ترى كل الولايات)
// role: "regional" (إدارة جهوية - ترى ولايتها فقط)

const usersDB = {
    "admin": { 
        password: "wizara123", 
        role: "central", 
        state: "الكل", 
        name: "الإدارة العامة للطفولة" 
    },
    "sousse": { 
        password: "000", 
        role: "regional", 
        state: "سوسة", 
        name: "المندوبية الجهوية بسوسة" 
    },
    "tunis": { 
        password: "111", 
        role: "regional", 
        state: "تونس", 
        name: "المندوبية الجهوية بتونس" 
    },
        "Mahdia": { 
        password: "333", 
        role: "regional", 
        state: "المهدية", 
        name: "المندوبية الجهوية بالمهدية" 
    },
    "monastir": { 
        password: "222", 
        role: "regional", 
        state: "المنستير", 
        name: "المندوبية الجهوية بالمنستير" 
    }
    // يمكنك إضافة المزيد من الولايات بنفس الطريقة
};
