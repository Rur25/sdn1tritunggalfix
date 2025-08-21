import React from 'react';
import { School, Award, Users, BookOpen, Cpu, Palette, Music, Trophy } from 'lucide-react';

const Profile = () => {
  const facilities = [
    { icon: BookOpen, name: 'Perpustakaan Modern', description: 'Koleksi buku lengkap dengan ruang baca yang nyaman' },
    { icon: Cpu, name: 'Lab Komputer', description: 'Fasilitas komputer terbaru untuk pembelajaran teknologi' },
    { icon: Palette, name: 'Ruang Seni', description: 'Studio seni untuk mengembangkan kreativitas siswa' },
    { icon: Music, name: 'Studio Musik', description: 'Ruang musik dengan alat musik lengkap' },
  ];

  const achievements = [
    { year: '2023', title: 'Juara 1 Olimpiade Matematika Kabupaten', category: 'Akademik' },
    { year: '2023', title: 'Juara 2 Lomba Cerdas Cermat IPA', category: 'Akademik' },
    { year: '2023', title: 'Juara 1 Festival Seni Budaya', category: 'Non-Akademik' },
    { year: '2022', title: 'Sekolah Adiwiyata Tingkat Kabupaten', category: 'Lingkungan' },
    { year: '2022', title: 'Juara 3 Lomba Robotika', category: 'Teknologi' },
    { year: '2022', title: 'Juara 1 Paduan Suara', category: 'Seni' },
  ];

  return (
    <div className="animate-fade-in">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white section-padding">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Profil Sekolah</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Mengenal lebih dekat SD 1 Tritunggal, sekolah yang berkomitmen memberikan pendidikan terbaik untuk masa depan cerah anak-anak Indonesia.
          </p>
        </div>
      </section>

      {/* Sejarah Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Sejarah Singkat</h2>
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>
                  SD 1 Tritunggal didirikan pada tahun 1985 dengan visi mencerdaskan anak-anak bangsa 
                  melalui pendidikan yang berkualitas dan berkarakter. Dimulai dari gedung sederhana 
                  dengan 5 ruang kelas, kini telah berkembang menjadi sekolah modern dengan fasilitas lengkap.
                </p>
                <p>
                  Selama lebih dari 35 tahun mengabdi, SD 1 Tritunggal telah meluluskan ribuan siswa 
                  yang kini tersebar di berbagai profesi dan berkontribusi untuk kemajuan bangsa. 
                  Sekolah ini terus berinovasi dalam metode pembelajaran dan pengembangan karakter siswa.
                </p>
                <p>
                  Dengan motto "Cerdas, Kreatif, dan Berkarakter", SD 1 Tritunggal berkomitmen 
                  memberikan pendidikan holistik yang tidak hanya fokus pada aspek akademik, 
                  tetapi juga pengembangan soft skills dan karakter mulia.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-r from-blue-50 to-yellow-50 rounded-3xl p-8">
                <img
                  src="https://images.pexels.com/photos/8613072/pexels-photo-8613072.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Gedung SD 1 Tritunggal"
                  className="w-full h-80 object-cover rounded-2xl shadow-lg"
                />
                <div className="absolute -bottom-4 -left-4 bg-yellow-400 text-gray-800 px-6 py-3 rounded-2xl font-bold shadow-lg">
                  <School className="inline h-5 w-5 mr-2" />
                  Sejak 1985
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fasilitas Section */}
      <section className="section-padding bg-gradient-to-r from-yellow-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Fasilitas Sekolah</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Fasilitas modern dan lengkap untuk mendukung proses pembelajaran yang optimal
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {facilities.map((facility, index) => (
              <div key={index} className="card p-8 hover:scale-105 transition-transform duration-300 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <facility.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{facility.name}</h3>
                <p className="text-gray-600 leading-relaxed">{facility.description}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card p-6 text-center">
              <div className="bg-yellow-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Ruang Kelas</h3>
              <p className="text-gray-600">18 ruang kelas ber-AC dengan kapasitas 25 siswa</p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="bg-green-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <School className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Aula</h3>
              <p className="text-gray-600">Aula serbaguna untuk acara sekolah dan pembelajaran</p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="bg-red-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Lapangan</h3>
              <p className="text-gray-600">Lapangan olahraga untuk berbagai aktivitas fisik</p>
            </div>
          </div>
        </div>
      </section>

      {/* Prestasi Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Prestasi Sekolah</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Berbagai pencapaian membanggakan yang diraih siswa dan sekolah
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="card p-6 hover:scale-105 transition-transform duration-300 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {achievement.year}
                  </div>
                  <Award className="h-6 w-6 text-yellow-500" />
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{achievement.title}</h3>
                <div className="text-sm text-blue-600 font-medium bg-blue-50 px-3 py-1 rounded-full inline-block">
                  {achievement.category}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profile;