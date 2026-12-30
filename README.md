# Nicat Məmmədov — EduConnect

Nicat Məmmədovun fizika tədris platforması. Layihə Cloudflare Pages üçün statik HTML/CSS/JavaScript əsaslıdır.

## Hazırkı mərhələ

- Responsive ana səhifə və giriş interfeysi
- Yenilənmiş tam ekranlı müəllim idarəetmə paneli
- Müəllim panelində ümumi statistika və 5 nəfərlik həftəlik reytinq bölmələri
- Şagirdlərin əlavə edilməsi, redaktəsi, silinməsi və kodlarının kopyalanması
- Sınaq nəticələrinin əl ilə daxil edilməsi və silinməsi
- Şagirdlərə müəllim qeydləri, tərif və xəbərdarlıqlar
- Tapşırıqların idarə edilməsi
- Ana səhifənin əsas mətnlərinin redaktəsi və sərbəst mətn bölmələri
- Mövcud altı şagirdin ilkin siyahısı saxlanılıb
- Mobil ekranlar üçün aşağı naviqasiya

## Hazırkı texniki məhdudiyyətlər

Bu mərhələdə müəllim panelinin məlumatları localStorage vasitəsilə həmin brauzerdə saxlanılır. Buna görə:
- Məlumatlar başqa cihazlarda avtomatik görünmür.
- Brauzer məlumatları silinərsə, saxlanmış məlumatlar itə bilər.
- Müəllim girişi hələ server tərəfdən təhlükəsiz autentifikasiya ilə qorunmur.
- Valideyn kabineti, real vaxt sinxronizasiya, push bildirişləri və WhatsApp avtomatlaşdırılması backend mərhələsində hazırlanmalıdır.
- Sınaq reytinqləri müəllimin daxil etdiyi ballara əsaslanır; sistem uydurma nəticə yaratmır.

## Cloudflare Pages

GitHub inteqrasiyası aktivdirsə, main branch-ə göndərilən dəyişikliklər avtomatik deploy oluna bilər. Build command: exit 0; build output directory: /.

<!-- deployment-check -->
