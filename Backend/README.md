# E-Commerce Backend API

RESTful API للتجارة الإلكترونية المتخصصة في بيع الإلكترونيات

## Stack التكنولوجي

- **Node.js** - Server runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## المتطلبات

- Node.js (v14+)
- MongoDB (محلي أو عن بعد)

## التثبيت

1. استنساخ المشروع:
```bash
git clone <repository-url>
cd Backend
```

2. تثبيت المكتبات:
```bash
npm install
```

3. إنشاء ملف `.env` بالبيانات التالية:
```env
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

4. تشغيل السيرفر:

**التطوير (مع Nodemon):**
```bash
npm run dev
```

**الإنتاج:**
```bash
npm start
```

## API Endpoints

### المصادقة (Authentication)

- `POST /api/auth/register` - تسجيل مستخدم جديد
- `POST /api/auth/login` - تسجيل الدخول

### الملف الشخصي (User Profile)

- `GET /api/users/profile` - الحصول على بيانات المستخدم (محمي)
- `PUT /api/users/profile` - تحديث البيانات أو كلمة المرور (محمي)

### المنتجات (Products)

- `GET /api/products` - الحصول على جميع المنتجات (مع خيارات التصفية)
  - Query params: `category`, `minPrice`, `maxPrice`, `search`
- `GET /api/products/:id` - الحصول على تفاصيل منتج معين
- `POST /api/products` - إضافة منتج جديد (Admin فقط)
- `PUT /api/products/:id` - تحديث المنتج (Admin فقط)
- `DELETE /api/products/:id` - حذف المنتج (Admin فقط)

### الطلبات (Orders)

- `POST /api/orders` - إنشاء طلب جديد (Checkout)
- `GET /api/orders/my-orders` - الحصول على جميع الطلبات السابقة (محمي)
- `GET /api/orders/:id` - الحصول على تفاصيل طلب معين (محمي)

## نموذج البيانات

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (enum: ['user', 'admin']),
  timestamps: true
}
```

### Product
```javascript
{
  name: String,
  price: Number,
  image: String (URL),
  type: String,
  description: String,
  size: String (enum: ['Small', 'Medium', 'Large']),
  rating: Number,
  category: String,
  color: String,
  timestamps: true
}
```

### Order
```javascript
{
  userId: ObjectId (ref: User),
  products: [
    {
      productId: ObjectId (ref: Product),
      quantity: Number,
      priceAtPurchase: Number
    }
  ],
  totalPrice: Number,
  discount: Number,
  status: String (enum: ['Pending', 'Completed']),
  timestamps: true
}
```

## أمثلة على الاستخدام

### تسجيل مستخدم جديد
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "أحمد محمد",
    "email": "ahmed@example.com",
    "password": "password123"
  }'
```

### تسجيل الدخول
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "ahmed@example.com",
    "password": "password123"
  }'
```

### الحصول على المنتجات مع التصفية
```bash
curl http://localhost:5000/api/products?category=smartphones&minPrice=100&maxPrice=1000
```

### إنشاء طلب جديد
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "products": [
      {
        "productId": "PRODUCT_ID_1",
        "quantity": 2
      },
      {
        "productId": "PRODUCT_ID_2",
        "quantity": 1
      }
    ],
    "discount": 50
  }'
```

## هيكل المشروع

```
Backend/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── productController.js
│   │   └── orderController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── productRoutes.js
│   │   └── orderRoutes.js
│   └── server.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

## الميزات الرئيسية

✅ المصادقة والتفويض باستخدام JWT
✅ تجزئة كلمات المرور باستخدام bcryptjs
✅ إدارة المنتجات (CRUD)
✅ نظام الطلبات مع دعم الكميات والأسعار المحفوظة
✅ تصفية وبحث المنتجات
✅ تسجيل الطلبات مع معلومات المستخدم

## ملاحظات أمان

- غيّر `JWT_SECRET` في ملف `.env` قبل الذهاب إلى الإنتاج
- تأكد من استخدام HTTPS في الإنتاج
- استخدم متغيرات بيئية آمنة للبيانات الحساسة

## الترخيص

ISC
