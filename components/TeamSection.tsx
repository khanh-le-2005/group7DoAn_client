import React from 'react';
import { FaUserTie } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const TeamSection: React.FC = () => {
  const { t } = useTranslation();

  // 👇 SỬA ĐOẠN NÀY: Kiểm tra an toàn trước khi dùng
  const getMembers = () => {
    const data = t('team.members', { returnObjects: true });
    // Nếu data là mảng thì dùng, nếu không thì trả về mảng rỗng để không bị lỗi .map
    return Array.isArray(data) ? data : [];
  };

  const members = getMembers();

  return (
    <section className="bg-brand-navy py-20 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 uppercase">
            {t('team.title')}
          </h2>
          <p className="text-brand-blue font-medium text-lg tracking-wider uppercase mb-2">
            {t('team.subtitle')}
          </p>
          <p className="text-gray-400 max-w-2xl mx-auto">
            {t('team.intro')}
          </p>
          <div className="w-24 h-1 bg-brand-accent mx-auto mt-6"></div>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {/* 👇 Thêm kiểm tra độ dài để hiển thị fallback nếu rỗng */}
          {members.length > 0 ? members.map((member: any, idx: number) => (
            <div key={idx} className="w-full md:w-[350px] bg-brand-light p-8 rounded-lg border border-brand-blue/10 hover:border-brand-accent/50 transition-all group text-center hover:-translate-y-2">
              <div className="w-24 h-24 mx-auto bg-brand-navy rounded-full flex items-center justify-center mb-6 border-2 border-brand-blue group-hover:border-brand-accent transition-colors relative overflow-hidden">
                <FaUserTie className="text-4xl text-gray-400 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
              <p className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-4">{member.role}</p>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">{member.desc}</p>
            </div>
          )) : (
            <div className="text-gray-500 text-center w-full">Đang cập nhật danh sách thành viên...</div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;