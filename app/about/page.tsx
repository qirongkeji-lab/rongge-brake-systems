'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary-600 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">{t.about.title}</h1>
          <p className="text-xl text-blue-100">{t.about.subtitle}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Company Story */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">{t.about.story}</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            {t.about.storyContent}
          </p>
        </div>

        {/* Mission */}
        <div className="mb-16 bg-primary-50 rounded-2xl p-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">{t.about.mission}</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            {t.about.missionContent}
          </p>
        </div>

        {/* Core Values */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">{t.about.values}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{t.about.valueQuality}</h3>
              <p className="text-gray-600">{t.about.valueQualityDesc}</p>
            </div>

            <div className="text-center p-6">
              <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{t.about.valueInnovation}</h3>
              <p className="text-gray-600">{t.about.valueInnovationDesc}</p>
            </div>

            <div className="text-center p-6">
              <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{t.about.valueService}</h3>
              <p className="text-gray-600">{t.about.valueServiceDesc}</p>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-gray-50 rounded-2xl p-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">{t.about.certifications}</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            {t.about.certContent}
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white p-6 rounded-lg text-center border-2 border-primary-200">
              <div className="text-3xl font-bold text-primary-600 mb-2">ISO/TS 16949</div>
              <div className="text-gray-600">Quality Management</div>
            </div>
            <div className="bg-white p-6 rounded-lg text-center border-2 border-primary-200">
              <div className="text-3xl font-bold text-primary-600 mb-2">ECE R90</div>
              <div className="text-gray-600">European Standard</div>
            </div>
            <div className="bg-white p-6 rounded-lg text-center border-2 border-primary-200">
              <div className="text-3xl font-bold text-primary-600 mb-2">CE</div>
              <div className="text-gray-600">European Conformity</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
