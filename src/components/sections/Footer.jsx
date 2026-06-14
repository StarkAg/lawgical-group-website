'use client';

import React from 'react';
import { NAV_LABELS, NAV_LINK_DEFS } from '@/lib/data';

const FOOTER_PRACTICES = [
  'Corporate & Commercial Law', 'Mergers & Acquisitions',
  'Commercial Litigation', 'Employment & Labour Law',
  'Real Estate & Property Law', 'Banking & Finance Law',
];

const SOCIAL_LINKS = [
  { label: 'in', name: 'LinkedIn' },
  { label: 'fb', name: 'Facebook' },
  { label: 'ig', name: 'Instagram' },
  { label: 'yt', name: 'YouTube' },
];

export default function Footer({ onNav, lang, cursorEnabled, onCursorToggle }) {
  const isAr = lang === 'ar';
  return (
    <footer className="footer bg-[var(--surface)] text-[var(--text-primary)] border-t border-[var(--color-border)] pt-16 pb-8" role="contentinfo">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-12 border-b border-[var(--color-border)] pb-12">
          {/* Brand */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src="/images/logos/logo.png" alt="Lawgical Group Logo" className="h-8 w-auto" />
                <span className="font-heading text-lg font-bold text-[var(--text-primary)]">Lawgical Group</span>
              </div>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed max-w-sm">
                {{
                  en: 'Strategic legal counsel for businesses across the UAE and GCC region. Your trusted legal partners since 2004.',
                  ar: 'مستشارون قانونيون استراتيجيون للشركات في الإمارات ومنطقة الخليج. شركاؤكم الموثوقون في القانون منذ 2004.',
                  zh: '为阿联酋和海合会（GCC）区域的企业提供战略法律服务。自 2004 年起成为您值得信赖的法律伙伴。'
                }[lang] || ''}
              </p>
            </div>
            
            {/* Custom Cursor Toggle for accessibility */}
            <div className="flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-bold">{({ en: 'Gavel Cursor:', ar: 'مؤشر المطرقة:', zh: '法槌光标:' }[lang] || 'Gavel Cursor:')}</span>
              <button 
                onClick={onCursorToggle}
                className={`text-[10px] font-bold px-3 py-1 rounded transition-all border ${cursorEnabled ? 'bg-brand-gold/10 border-brand-gold text-brand-gold' : 'border-[var(--color-border)] text-[var(--text-secondary)]'}`}
              >
                {cursorEnabled ? ({ en: 'ACTIVE', ar: 'نشط', zh: '已启用' }[lang] || 'ACTIVE') : ({ en: 'DISABLED', ar: 'معطل', zh: '已禁用' }[lang] || 'DISABLED')}
              </button>
            </div>

            <div className="social-links flex gap-2" role="list" aria-label="Social media links">
              {SOCIAL_LINKS.map(s => (
                <a key={s.name} href="#" className="social-btn w-9 h-9 rounded-full border border-[var(--color-border)] flex items-center justify-center text-xs text-[var(--text-secondary)] hover:border-brand-gold hover:text-brand-gold transition-colors" aria-label={s.name} role="listitem">{s.label}</a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <div className="text-[10px] font-body font-bold text-brand-gold uppercase tracking-widest mb-6">{{ en: 'Quick Links', ar: 'روابط سريعة', zh: '快速链接' }[lang] || 'Quick Links'}</div>
            <div className="flex flex-col gap-3">
              {NAV_LINK_DEFS.map(l => (
                <span
                  key={l.key}
                  className="footer-link text-sm text-[var(--text-secondary)] hover:text-brand-gold cursor-pointer transition-colors"
                  onClick={() => onNav(l.key)}
                  role="button"
                  tabIndex={0}
                >
                  {NAV_LABELS[lang][l.labelKey]}
                </span>
              ))}
            </div>
          </div>

          {/* Practice areas */}
          <div className="lg:col-span-3">
            <div className="text-[10px] font-body font-bold text-brand-gold uppercase tracking-widest mb-6">{{ en: 'Practice Areas', ar: 'مجالات الممارسة', zh: '业务领域' }[lang] || 'Practice Areas'}</div>
            <div className="flex flex-col gap-3">
              {FOOTER_PRACTICES.map(p => (
                <span key={p} className="footer-link text-sm text-[var(--text-secondary)] hover:text-brand-gold cursor-pointer transition-colors" onClick={() => onNav('practice')} role="button" tabIndex={0}>
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <div className="text-[10px] font-body font-bold text-brand-gold uppercase tracking-widest mb-2">{{ en: 'Contact Us', ar: 'تواصل معنا', zh: '联系我们' }[lang] || 'Contact Us'}</div>
            <div className="text-sm text-[var(--text-secondary)] leading-relaxed">
              📍 Bay Square 2, Level 8<br />Business Bay, Dubai, UAE<br />
              <span className="text-xs text-[var(--text-secondary)]/60 mt-1 block">
                {{ en: 'Serving clients across the UAE & GCC', ar: 'نخدم عملاءنا في الإمارات ومنطقة الخليج', zh: '服务阿联酋及海合会区域的客户' }[lang] || ''}
              </span>
            </div>
            <div className="text-sm text-[var(--text-secondary)]">📞 +971 4 XXX XXXX</div>
            <div className="text-sm text-[var(--text-secondary)]">✉ info@lawgicalgroup.com</div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom flex flex-wrap justify-between items-center gap-4 text-xs text-[var(--text-secondary)] border-t border-[var(--color-border)] pt-8">
          <span>© 2026 Lawgical Group. {{ en: 'All rights reserved. Registered in Dubai, UAE.', ar: 'جميع الحقوق محفوظة.', zh: '保留所有权利。注册于阿联酋迪拜。' }[lang] || ''}</span>
          <div className="footer-bottom-links flex gap-6">
            {({
              en: ['Privacy Policy', 'Terms of Use', 'Legal Disclaimer'],
              ar: ['سياسة الخصوصية', 'شروط الاستخدام', 'إخلاء المسؤولية'],
              zh: ['隐私政策', '使用条款', '免责声明']
            }[lang] || ['Privacy Policy', 'Terms of Use', 'Legal Disclaimer']).map(t => (
              <span key={t} className="footer-link hover:text-brand-gold cursor-pointer transition-colors">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
