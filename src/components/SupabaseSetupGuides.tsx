/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Database, Key, Terminal, Copy, Check, ExternalLink, Cloud, ArrowDown } from 'lucide-react';
import { SUPABASE_SQL_SCHEMA } from '../data';

export default function SupabaseSetupGuides() {
  const [activeTab, setActiveTab] = useState<'sql' | 'env' | 'steps'>('steps');
  const [copied, setCopied] = useState(false);

  const handleCopySql = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
      {/* Header */}
      <div className="p-6 bg-gradient-to-r from-emerald-600 to-indigo-700 text-white">
        <div className="flex items-center gap-3">
          <Database className="w-8 h-8 text-emerald-300" />
          <div>
            <h2 className="text-xl font-bold font-sans">إلكترونيات الربط وبنية قاعدة البيانات (Supabase & SQL)</h2>
            <p className="text-emerald-100 text-sm mt-1">خرائط ومخططات التهيئة والتشغيل والرفع على السحابة</p>
          </div>
        </div>
      </div>

      {/* Navigation tabs */}
      <div className="flex border-b border-slate-100 bg-slate-50/50 p-2 gap-2">
        <button
          onClick={() => setActiveTab('steps')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'steps'
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Database className="w-4 h-4" />
          خطوات الإعداد والتهيئة
        </button>
        <button
          onClick={() => setActiveTab('sql')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'sql'
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Terminal className="w-4 h-4" />
          مخطط الجدول SQL Schema
        </button>
        <button
          onClick={() => setActiveTab('env')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'env'
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Key className="w-4 h-4" />
          متغيرات البيئة والرفع (Vercel)
        </button>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'steps' && (
          <div className="space-y-6">
            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100/50">
              <h3 className="text-emerald-800 font-bold shrink-0 text-base flex items-center gap-2 mb-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white text-xs">✓</span>
                بيئة المحاكاة الذكية نشطة الآن!
              </h3>
              <p className="text-emerald-700 text-sm leading-relaxed">
                يقوم هذا التطبيق بمحاكاة كاملة 100% لعمليات Supabase Auth وقاعدة بيانات المهام محلياً عبر محرك <code className="bg-emerald-100/80 px-1 rounded text-emerald-800 font-mono text-xs">localStorage</code> ليتيح لك تجربة نظام المهام ولوحة المدير مباشرة بدون انتظار تفعيل السحابة. يمكنك العثور على التعليمات أدناه لتوصيل قاعدة بياناتك الحقيقية.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="flex items-center justify-between mb-3 text-indigo-600">
                  <span className="text-lg font-bold">١. إنشاء مشروع</span>
                  <Database className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-sm mb-1 text-slate-800">حساب في Supabase</h4>
                <p className="text-xs text-slate-600 leading-relaxed">أدخل إلى موقع Supabase وأنشئ مشروعاً جديداً واختر خادم الشرق الأوسط أو الأقرب إليك للتجاوب الأسرع.</p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="flex items-center justify-between mb-3 text-indigo-600">
                  <span className="text-lg font-bold">٢. لصق كود الجداول</span>
                  <Terminal className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-sm mb-1 text-slate-800">قسم SQL Editor</h4>
                <p className="text-xs text-slate-600 leading-relaxed">افتح محرر SQL Editor من القائمة الجانبية في لوحة تحكم سوبابيز، وألصق الكود الكامل المتواجد في التبويب المجاور.</p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="flex items-center justify-between mb-3 text-indigo-600">
                  <span className="text-lg font-bold">٣. ربط الصلاحيات RLS</span>
                  <Key className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-sm mb-1 text-slate-800">تشغيل أوتوماتيكي</h4>
                <p className="text-xs text-slate-600 leading-relaxed">يتضمن المخطط حماية شاملة للملفات وربط المستخدمين بالمهام تلقائياً مع تمييز العضو <code className="bg-indigo-100 px-1 rounded text-indigo-800">control.mogma@gmail.com</code> كمدير.</p>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
              <h3 className="font-bold text-sm text-slate-800">ملف التعريف بالعميل (Client Integration Blueprint)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                في مشروع Vercel أو تطبيق React الحقيقي، قم بتثبيت حزمة <code className="bg-slate-200 px-1.5 py-0.5 rounded text-slate-800 font-mono">@supabase/supabase-js</code> وإنشاء الملف التالي للتخاطب المباشر:
              </p>
              <pre className="bg-slate-900 text-slate-200 p-3 rounded-lg font-mono text-xs overflow-x-auto text-left" dir="ltr">
{`// src/lib/supabaseClient.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);`}
              </pre>
            </div>
          </div>
        )}

        {activeTab === 'sql' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-500">قم بنسخ هذا المخطط ولصقه في قسم الـ SQL Editor لتأسيس الجداول والسياسات والدوال الأمنية بكبسة واحدة.</p>
              <button
                onClick={handleCopySql}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-indigo-700 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    تم النسخ!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    نسخ الكود الكلي SQL
                  </>
                )}
              </button>
            </div>

            <div className="relative">
              <pre className="bg-slate-900 text-slate-200 p-4 rounded-xl font-mono text-xs overflow-x-auto text-left h-72 border border-slate-800 leading-relaxed" dir="ltr">
                {SUPABASE_SQL_SCHEMA}
              </pre>
              <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-900 to-transparent pointer-events-none rounded-b-xl" />
            </div>
          </div>
        )}

        {activeTab === 'env' && (
          <div className="space-y-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
              <h4 className="font-semibold text-sm text-slate-800 flex items-center gap-2">
                <Cloud className="w-4 h-4 text-sky-500" />
                متغيرات البيئة للإنتاج (.env)
              </h4>
              <p className="text-xs text-slate-600">أضف هذه المتغيرات في لوحة تحكم Vercel أو في ملف <code className="bg-slate-100 px-1 py-0.5 rounded text-indigo-700 font-mono">.env.local</code> الخاص بك:</p>
              
              <div className="bg-slate-900 text-slate-200 p-4 rounded-lg font-mono text-xs text-left overflow-x-auto space-y-1" dir="ltr">
                <div># Supabase Configuration Params</div>
                <div>VITE_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL</div>
                <div>VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_PUBLIC_KEY</div>
              </div>
            </div>

            <div className="border border-slate-100 rounded-xl p-4 bg-slate-50/50">
              <h4 className="font-semibold text-sm text-slate-800 mb-2">تعليمات جاهزية Vercel (Vercel Deploy Best Practices)</h4>
              <ul className="text-xs text-slate-600 space-y-2 list-disc list-inside">
                <li>المشروع مجهز كلياً بهيكل ملفات قياسي ومكتبة <code className="bg-slate-100 px-1 rounded text-red-600">TypeScript</code> وخاضع لاختبار التدقيق.</li>
                <li>الملف الرئيسي <code className="bg-slate-100 px-1 rounded text-indigo-700">package.json</code> مجهز بالأدوات المطلوبة مع معالجة المخرجات بمجلد <code className="bg-slate-100 px-1 rounded text-indigo-700">dist</code>.</li>
                <li>يتم بناء التطبيق على خوادم Vercel بمجرد ربط مستودع GitHub الخاص بك والضغط على <strong>Deploy</strong>.</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
