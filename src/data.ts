/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Task, UserProfile } from './types';

export const SEED_USERS: UserProfile[] = [
  {
    id: 'user-1',
    email: 'ahmed@system.com',
    role: 'user',
    fullName: 'أحمد خالد المري',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces',
  },
  {
    id: 'user-2',
    email: 'sara@system.com',
    role: 'user',
    fullName: 'سارة علي الغامدي',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces',
  },
  {
    id: 'user-3',
    email: 'yousef@system.com',
    role: 'user',
    fullName: 'يوسف عمر الحربي',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces',
  },
  {
    id: 'admin-1',
    email: 'control.mogma@gmail.com', // Admin user
    role: 'admin',
    fullName: 'المدير العام للمنظومة',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=faces',
  }
];

// Helper to get relative dates (today, yesterday, tomorrow, last week)
const getRelativeDateString = (offsetDays: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
};

export const SEED_TASKS: Task[] = [
  // Ahmed's Tasks
  {
    id: 'task-1',
    title: 'تطوير واجهة تسجيل الدخول الموحدة',
    description: 'تحسين تجربة تسجيل الدخول وربط الحقول بالتحقق من صحة المدخلات وإضافة ميزة تذكرني لتسهيل الدخول المستقبلي.',
    date: getRelativeDateString(0), // Today
    status: 'InProgress',
    notes: 'الواجهة جاهزة بنسبة 80%، يتبقى ربطها مع الـ API التجريبي وتعديل هوامش الزر الرئيسي.',
    userId: 'user-1',
    userEmail: 'ahmed@system.com',
    createdAt: new Date().toISOString()
  },
  {
    id: 'task-2',
    title: 'مراجعة طلبات الترقية وتصحيح الثغرات الأمنية',
    description: 'فحص الكود الأخير لطلبات سحب التغييرات والتأكد من توافق معايير الأمان الموصى بها في تقرير الأسبوع الماضي.',
    date: getRelativeDateString(-1), // Yesterday
    status: 'Completed',
    notes: 'تمت المراجعة والموافقة على التعديلات وتثبيتها في بيئة الاختبار بكفاءة عالية.',
    userId: 'user-1',
    userEmail: 'ahmed@system.com',
    createdAt: new Date().toISOString()
  },
  {
    id: 'task-3',
    title: 'إعداد خطة مشروع التحول الرقمي الربع سنوي',
    description: 'توثيق وتوزيع المهام على الفريق وتحديد المعالم الرئيسية لتسليم النسخة التجريبية الأولى.',
    date: getRelativeDateString(1), // Tomorrow
    status: 'Pending',
    notes: 'يجب التنسيق مع مدير المالية حول الميزانية التقريبية قبل نشر الخطة رسميًا لجميع الأعضاء.',
    userId: 'user-1',
    userEmail: 'ahmed@system.com',
    createdAt: new Date().toISOString()
  },

  // Sara's Tasks
  {
    id: 'task-4',
    title: 'تصميم الواجهات الكرتونية للوحة التحكم الإدارية',
    description: 'تنفيذ التصاميم الجرافيكية وخرائط تجربة العميل وعرض ملفات Figma على الإدارة لأخذ التقييم.',
    date: getRelativeDateString(0), // Today
    status: 'Completed',
    notes: 'تم اعتماد التصاميم بنسبة 100% مع طلب باقة ألوان ذات تباين أعلى للنص العربي.',
    userId: 'user-2',
    userEmail: 'sara@system.com',
    createdAt: new Date().toISOString()
  },
  {
    id: 'task-5',
    title: 'صياغة المحتوى العربي والترجمات للنظام وبوابة النفاذ',
    description: 'كتابة نصوص التلميحات وإرشادات الإعداد والأخطاء الشائعة بأسلوب تفاعلي سهل وبسيط للمستخدم النهائي.',
    date: getRelativeDateString(0), // Today
    status: 'InProgress',
    notes: 'تم الانتهاء من نصوص لوحة التحكم، والان جاري صياغة شروط الخصوصية وبنود الاستخدام.',
    userId: 'user-2',
    userEmail: 'sara@system.com',
    createdAt: new Date().toISOString()
  },
  {
    id: 'task-6',
    title: 'اختبار تجاوب الموقع مع شاشات الهواتف المحمولة القديمة',
    description: 'تحديد المشكلات المتعلقة بالاتساق ومواقع الهوامش وتداخل العناصر على متصفح سفاري للهواتف.',
    date: getRelativeDateString(-2), // 2 days ago
    status: 'Completed',
    notes: 'تم معالجة مشكلة اتجاه النصوص وحواف القوائم المنبثقة.',
    userId: 'user-2',
    userEmail: 'sara@system.com',
    createdAt: new Date().toISOString()
  },

  // Yousef's Tasks
  {
    id: 'task-7',
    title: 'تحسين سرعة استعلامات قاعدة البيانات المركبة',
    description: 'فحص جداول المهام والمستخدمين وإضافة الفهارس المناسبة لتقليص زمن الاستجابة إلى أقل من 100ms.',
    date: getRelativeDateString(0), // Today
    status: 'Pending',
    notes: 'بانتظار موافقة مهندس الاستضافة لتجربة الفهارس في بيئة الإنتاج المباشرة لتجنب قفل الجداول.',
    userId: 'user-3',
    userEmail: 'yousef@system.com',
    createdAt: new Date().toISOString()
  },
  {
    id: 'task-8',
    title: 'تكامل واجهات الدفع الإلكتروني مع مزودي الخدمة المحليين',
    description: 'تطبيق التحديث الأخير لبروتوكول التحقق الأمني الثنائي واستقبال إشعارات خطافات الويب بنجاح.',
    date: getRelativeDateString(-1), // Yesterday
    status: 'InProgress',
    notes: 'الاختبار الأولي ناجح، تبقى ضبط التنبيهات الموقوتة للعمليات الفاشلة أو المعلقة.',
    userId: 'user-3',
    userEmail: 'yousef@system.com',
    createdAt: new Date().toISOString()
  },
  {
    id: 'task-9',
    title: 'تصميم نموذج تصدير التقارير التلقائية بصيغة CSV',
    description: 'إنشاء آلية معالجة جماعية خلفية لتحويل سجلات المهام الأسبوعية والشهرية لملفات إكسل منظمة.',
    date: getRelativeDateString(-5), // 5 days ago
    status: 'Completed',
    notes: 'يعمل بكفاءة مع القدرة على فرز البيانات لكل موظف وتلوين الأعمدة الإجمالية تلقائياً.',
    userId: 'user-3',
    userEmail: 'yousef@system.com',
    createdAt: new Date().toISOString()
  }
];

export const SUPABASE_SQL_SCHEMA = `-- ==========================================
-- مخطط قاعدة البيانات لقاعدة بيانات Supabase (PostgreSQL)
-- نظام إدارة المهام اليومية المتكامل
-- ==========================================

-- 1. تفعيل حزمة التحقق التلقائي لـ UUIDs عند الحاجة
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. جدول ملفات المستخدمين المخصص (يتصل تلقائياً بـ auth.users الخاص بـ Supabase Auth)
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email VARCHAR(255) UNIQUE NOT NULL,
    role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    full_name VARCHAR(150) NOT NULL,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. تفعيل الحماية على مستوى الصفوف (Row Level Security) لجدول البروفايلات
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 4. جدول المهام اليومية (Daily Tasks)
CREATE TABLE public.tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    status VARCHAR(20) NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'InProgress', 'Completed')),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. تفعيل الحماية على مستوى الصفوف (Row Level Security) لجدول المهام
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

-- ==========================================
-- سياسات الأمان والحماية بالبيانات (RLS POLICIES)
-- ==========================================

-- سياسات جدول البروفايلات (Profiles)
CREATE POLICY "المستخدم يستطيع رؤية بروفايله الخاص"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "المدراء يستطيعون قراءة جميع البروفايلات"
    ON public.profiles FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.profiles 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

CREATE POLICY "تعديل البروفايل الشخصي للمستخدم نفسه"
    ON public.profiles UPDATE
    USING (auth.uid() = id);

-- سياسات جدول المهام (Tasks)
CREATE POLICY "المستخدم العادي يستطيع قراءة مهامه الخاصة فقط"
    ON public.tasks FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "المستخدم العادي يستطيع إضافة مهام لنفسه"
    ON public.tasks FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "المستخدم العادي يستطيع تعديل مهامه الخاصة"
    ON public.tasks FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "المستخدم العادي يستطيع حذف مهامه الخاصة"
    ON public.tasks FOR DELETE
    USING (auth.uid() = user_id);

-- سياسات وصول المسؤولين (Admin Full Privileges)
CREATE POLICY "المدير العام يستطيع رؤية جميع سجلات المهام لكل موظف"
    ON public.tasks FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.profiles 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

CREATE POLICY "المدير العام يستطيع حذف وتحديث أي مهمة"
    ON public.tasks FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM public.profiles 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- ==========================================
-- وظيفة الربط التلقائي (Trigger) لإنشاء بروفايل عند تسجيل مستخدم جديد
-- ==========================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, role)
    VALUES (
        new.id,
        new.email,
        COALESCE(new.raw_user_meta_data->>'full_name', 'مستخدم جديد'),
        -- يمكنك تعيين الإيميل الأول كأدمن تلقائياً أو بشكل يدوي
        CASE WHEN new.email = 'control.mogma@gmail.com' THEN 'admin' ELSE 'user' END
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
`;
