/**
 * ============================================================
 * KURASI PUSPRESNAS — Modul penyusun berkas pengajuan kurasi ajang talenta
 * Acuan: Pedoman Pengelolaan Ajang Talenta Peserta Didik (Puspresnas, 2023),
 *        FAQ Kurasi Prestasi (13 dokumen penyelenggara), prasyarat Instrumen 1A
 *        (dokumen standar operasional, struktur kepanitiaan, kualifikasi juri).
 * Data lomba (peserta, sebaran, pemenang, nomor lomba) diambil otomatis dari aplikasi;
 * Super Admin hanya melengkapi data penyelenggara, panitia, juri, dan pendukung.
 * ============================================================
 */
const KUR_MAX = { sc: 30, oc: 60, juri: 60, riwayat: 30, biaya: 15, hadiah: 15, mitra: 30, publikasi: 20, media: 40 };
const KUR_TUGAS = {
  'ketua': 'Memimpin, mengoordinasikan, dan bertanggung jawab atas seluruh penyelenggaraan ajang.',
  'wakil ketua': 'Membantu ketua dan mewakili ketua apabila berhalangan.',
  'sekretaris': 'Mengelola administrasi, persuratan, pendataan peserta, dan dokumentasi kepanitiaan.',
  'bendahara': 'Mengelola anggaran, penerimaan, pengeluaran, dan laporan keuangan secara akuntabel.',
  'koordinator lomba': 'Menyusun dan mengendalikan pelaksanaan teknis lomba, jadwal, serta start list.',
  'koordinator perlombaan': 'Menyusun dan mengendalikan pelaksanaan teknis lomba, jadwal, serta start list.',
  'seksi pendaftaran': 'Melayani pendaftaran, verifikasi berkas, dan pembayaran peserta.',
  'seksi acara': 'Menyusun rundown, upacara pembukaan/penutupan, dan penyerahan penghargaan.',
  'seksi publikasi': 'Menyebarluaskan informasi ajang dan hasil kejuaraan melalui media cetak/elektronik.',
  'seksi dokumentasi': 'Mendokumentasikan pelaksanaan ajang (foto/video) dan sarana prasarana.',
  'seksi perlengkapan': 'Menyiapkan sarana dan prasarana utama serta pendukung ajang.',
  'seksi kesehatan': 'Menyediakan layanan kesehatan dan pertolongan pertama selama ajang.',
  'seksi keamanan': 'Menjaga ketertiban dan keamanan lokasi selama ajang berlangsung.',
  'seksi it': 'Mengelola sistem informasi pendaftaran, start list, hasil live, dan publikasi daring.',
  'seksi konsumsi': 'Menyediakan konsumsi panitia, juri, dan petugas.'
};

// ── Penyimpanan per musim (kunci berawalan _ agar tidak ikut tampil di portal publik) ──
function kurKey_(musim) { return '_kurasi_' + String(musim || cfg_().musim); }
function kurRaw_(musim) { try { return JSON.parse(cfg_()[kurKey_(musim)] || '{}') || {}; } catch (e) { return {}; } }
function kurDefault_() {
  const c = cfg_(), wasit = readT_('TBL_USERS_ROLES').filter(function (u) { return u.role === R.WS && u.status === 'ACTIVE'; });
  let url = c.portal_url || ''; if (!url) { try { url = ScriptApp.getService().getUrl() || ''; } catch (e) { } }
  const pub = [{ judul: 'Portal resmi hasil & daftar juara', url: url }];
  ['ig1', 'ig2', 'yt1', 'yt2'].forEach(function (k) { if (c[k]) pub.push({ judul: (k.charAt(0) === 'i' ? 'Instagram ' : 'YouTube ') + (c[k].match(/[^\/]+\/?$/) || [''])[0].replace(/\/$/, ''), url: c[k] }); });
  return {
    org: { nama: '', jenis: 'Masyarakat', legal_akta: '', legal_sk: '', alamat: '', kota: 'Jakarta', telp: c.kontak_telp || '', email: c.kontak_email || '', web: url, pimpinan: c.ttd_ketua_nama || '', jabatan: c.ttd_ketua_jabatan || 'Ketua', nip: '', no_surat: '', tgl_surat: Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'), no_sk_panitia: '', no_sk_juri: '', no_sk_pemenang: '', ttd_id: '', cap_id: '' },
    ajang: { nama: String(c.app_name || 'Kejuaraan Renang Pelajar'), subjudul: c.buku_subjudul || '', cabang: 'Renang', bidang: 'Olahraga', bentuk: 'Kompetisi', tingkat: ['Kabupaten/Kota', 'Provinsi', 'Nasional', 'Internasional'].indexOf(c.tingkat_event) >= 0 ? c.tingkat_event : 'Provinsi', metode: 'Luring', tgl_mulai: /^\d{4}-\d{2}-\d{2}$/.test(c.tanggal_mulai || '') ? c.tanggal_mulai : '', tgl_selesai: /^\d{4}-\d{2}-\d{2}$/.test(c.tanggal_selesai || '') ? c.tanggal_selesai : (/^\d{4}-\d{2}-\d{2}$/.test(c.tanggal_mulai || '') ? c.tanggal_mulai : ''), waktu_teks: c.tanggal_teks || '', tempat: c.lokasi || '', edisi: '', tahun_awal: '', frekuensi: 'Tahunan', seleksi: '1', tahapan: 'Seri penyisihan berdasarkan waktu (timed final): peringkat ditentukan dari catatan waktu seluruh seri pada setiap nomor lomba.', tujuan: 'Mewadahi dan mengembangkan bakat renang peserta didik; menjaring talenta unggul secara adil dan berjenjang; memberikan pengakuan prestasi untuk mendukung karier belajar dan karier profesional; serta menumbuhkan karakter Profil Pelajar Pancasila melalui sportivitas.', aturan: 'World Aquatics dan PB Akuatik Indonesia', catatan_kendala: '' },
    riwayat: [], sc: [], oc: [],
    juri: wasit.map(function (u) { return { nama: u.full_name, peran: 'Wasit Utama (Referee)', lisensi: u.license_number ? 'Lisensi Wasit Renang' : '', no_lisensi: u.license_number || '', instansi: '', wilayah: '', pengalaman: '' }; }),
    biaya: [{ sumber: 'Biaya pendaftaran peserta', ket: 'Dikelola transparan untuk operasional ajang (nirlaba).' }],
    nirlaba: 'Ajang diselenggarakan tidak berorientasi komersial (nirlaba). Seluruh dana digunakan untuk operasional, penghargaan, dan pengembangan ajang.',
    hadiah: [{ peringkat: 'Juara I', bentuk: 'Medali emas dan piagam penghargaan' }, { peringkat: 'Juara II', bentuk: 'Medali perak dan piagam penghargaan' }, { peringkat: 'Juara III', bentuk: 'Medali perunggu dan piagam penghargaan' }, { peringkat: 'Juara umum', bentuk: 'Trofi juara umum sekolah dan klub' }, { peringkat: 'Seluruh peserta', bentuk: 'Sertifikat peserta elektronik' }],
    mitra: [], publikasi: pub, media: [],
    dok: { album: '', link: '' },
    sert: { format: '{EV}.{R}/KRP/{TAHUN}' }
  };
}
function kurData_(musim) {
  const d = kurDefault_(), r = kurRaw_(musim), c = cfg_();
  if (musim && musim !== c.musim) { // event lalu: identitas ajang dari event itu sendiri (Portofolio/arsip), bukan dari event berjalan
    try { const A = pfOtomatis_()[musim] || {}, P = pfSimpanan_()['m:' + musim] || {}, tg = P.tgl_mulai || A.tgl_mulai || '', ts = P.tgl_selesai || A.tgl_selesai || tg;
      Object.assign(d.ajang, { nama: P.judul || A.judul || d.ajang.nama, subjudul: '', tgl_mulai: /^\d{4}-\d{2}-\d{2}$/.test(tg) ? tg : '', tgl_selesai: /^\d{4}-\d{2}-\d{2}$/.test(ts) ? ts : '', waktu_teks: '', tempat: P.lokasi || A.lokasi || '' });
      if (['Kabupaten/Kota', 'Provinsi', 'Nasional', 'Internasional'].indexOf(P.tingkat || A.tingkat) >= 0) d.ajang.tingkat = P.tingkat || A.tingkat; if (P.edisi) d.ajang.edisi = String(P.edisi);
    } catch (e) { }
  }
  Object.keys(d).forEach(function (k) { if (r[k] === undefined) return; if (Array.isArray(d[k])) d[k] = Array.isArray(r[k]) ? r[k] : d[k]; else if (typeof d[k] === 'object') d[k] = Object.assign({}, d[k], r[k] || {}); else d[k] = r[k]; });
  return d;
}
function kurBersih_(d) { // batasi panjang & jumlah baris, hanya kolom teks
  const t = function (v, n) { return String(v == null ? '' : v).slice(0, n || 400); }, o = kurDefault_();
  ['org', 'ajang', 'dok', 'sert'].forEach(function (g) { Object.keys(o[g]).forEach(function (k) { o[g][k] = t((d[g] || {})[k], k === 'tujuan' || k === 'tahapan' || k === 'catatan_kendala' ? 2000 : 400); }); });
  Object.keys(KUR_MAX).forEach(function (k) {
    const L = Array.isArray(d[k]) ? d[k] : [];
    o[k] = L.slice(0, KUR_MAX[k]).map(function (row) { const r = {}; Object.keys(row || {}).forEach(function (f) { if (/^[a-z_]{1,20}$/.test(f)) r[f] = t(row[f], f === 'pengalaman' || f === 'tugas' ? 600 : 300); }); return r; })
      .filter(function (row) { return Object.keys(row).some(function (f) { return row[f]; }); });
  });
  o.nirlaba = t(d.nirlaba, 1500);
  ['ttd_id', 'cap_id'].forEach(function (k) { if (o.org[k] && !/^[\w-]{10,80}$/.test(o.org[k])) o.org[k] = ''; });
  return o;
}

// ── Statistik otomatis dari data lomba ──
function kurStat_(musim) {
  const cfg = cfg_(); musim = musim || cfg.musim;
  if (kurArsip_(musim)) return kurStatArsip_(musim);
  const atl = idx_(readT_('TBL_ATLET'), 'atlet_id'), kont = idx_(readT_('TBL_KONTINGEN'), 'kontingen_id'), evs = idx_(readM_('TBL_MASTER_NOMOR_LOMBA'), 'event_id'), jen = idx_(readM_('TBL_MASTER_JENJANG'), 'kode_jenjang');
  const ents = readT_('TBL_REGISTRASI_ENTRI').filter(function (e) { return e.musim === musim && e.status_verifikasi === 'VERIFIED'; });
  const res = readT_('TBL_RACE_RESULTS').filter(function (r) { return r.musim === musim && r.status_pengesahan === 'SAH'; });
  const S = { atlet: {}, sekolah: {}, klub: {}, kont: {}, kota: {}, prov: {}, jen: {}, nomor: {}, entri: ents.length, putra: 0, putri: 0 };
  ents.forEach(function (e) {
    const a = atl[e.atlet_id]; if (!a) return; const ev = evs[e.event_id] || {};
    const n = S.nomor[e.event_id] || (S.nomor[e.event_id] = { no: ev.event_no, nama: ev.event_name, g: ev.gender, jk: ev.jenjang_kode, peserta: 0, juara: 0 }); n.peserta++;
    if (S.atlet[a.atlet_id]) return; S.atlet[a.atlet_id] = 1; if (a.jenis_kelamin === 'PUTRA') S.putra++; else S.putri++;
    const kota = String(a.kota_asal || (kont[a.kontingen_id] || {}).kota_kabupaten || '-').trim() || '-', prov = String(a.provinsi_asal || (kont[a.kontingen_id] || {}).provinsi || '-').trim() || '-';
    const kk = kota.toUpperCase(); (S.kota[kk] = S.kota[kk] || { nama: kota, prov: prov, n: 0, sk: {} }).n++;
    const pk = prov.toUpperCase(); (S.prov[pk] = S.prov[pk] || { nama: prov, n: 0, kota: {} }).n++; S.prov[pk].kota[kk] = 1;
    if (a.sekolah_nama) { const sk = nk_(a.sekolah_nama); (S.sekolah[sk] = S.sekolah[sk] || { nama: a.sekolah_nama, kota: kota, n: 0 }).n++; S.kota[kk].sk[sk] = 1; }
    if (a.klub_nama) { const kl = nk_(a.klub_nama); (S.klub[kl] = S.klub[kl] || { nama: a.klub_nama, n: 0 }).n++; }
    S.kont[a.kontingen_id] = 1;
    const j = S.jen[a.jenjang_kode] || (S.jen[a.jenjang_kode] = { nama: (jen[a.jenjang_kode] || {}).nama_jenjang || a.jenjang_kode, putra: 0, putri: 0 }); if (a.jenis_kelamin === 'PUTRA') j.putra++; else j.putri++;
  });
  const win = res.filter(function (r) { return r.medal && r.status_lomba === 'OK' && r.rank_event > 0 && r.rank_event <= 3; }).sort(function (a, b) { return ((evs[a.event_id] || {}).event_no - (evs[b.event_id] || {}).event_no) || a.rank_event - b.rank_event; });
  win.forEach(function (r) { const n = S.nomor[r.event_id]; if (n) n.juara++; });
  const nP = Object.keys(S.prov).length, nK = Object.keys(S.kota).length, tingkat = nP >= 4 ? 'Nasional' : nK >= 4 ? 'Provinsi' : 'Kabupaten/Kota';
  const nomorSah = {}; res.forEach(function (r) { nomorSah[r.event_id] = 1; });
  return {
    musim: musim, atlet: Object.keys(S.atlet).length, entri: S.entri, putra: S.putra, putri: S.putri, kontingen: Object.keys(S.kont).length,
    sekolah: Object.keys(S.sekolah).map(function (k) { return S.sekolah[k]; }).sort(function (a, b) { return b.n - a.n; }),
    klub: Object.keys(S.klub).map(function (k) { return S.klub[k]; }).sort(function (a, b) { return b.n - a.n; }),
    kota: Object.keys(S.kota).map(function (k) { return { nama: S.kota[k].nama, prov: S.kota[k].prov, n: S.kota[k].n }; }).sort(function (a, b) { return b.n - a.n; }),
    sebaran: kurSebaran_(S.kota), nSekolah: Object.keys(S.sekolah).length, sumber: 'WEB',
    prov: Object.keys(S.prov).map(function (k) { return { nama: S.prov[k].nama, n: S.prov[k].n, kota: Object.keys(S.prov[k].kota).length }; }).sort(function (a, b) { return b.n - a.n; }),
    jenjang: Object.keys(S.jen).map(function (k) { return Object.assign({ kode: k }, S.jen[k]); }).sort(function (a, b) { return ((jen[a.kode] || {}).urutan || 0) - ((jen[b.kode] || {}).urutan || 0); }),
    nomor: Object.keys(S.nomor).map(function (k) { return Object.assign({ id: k }, S.nomor[k]); }).sort(function (a, b) { return a.no - b.no; }),
    nomorAktif: (musim === cfg.musim ? readM_('TBL_MASTER_NOMOR_LOMBA').filter(function (e) { return e.is_active; }).length : readM_('TBL_MASTER_NOMOR_LOMBA').filter(function (e) { return e.musim === musim; }).length) || Object.keys(S.nomor).length, nomorSah: Object.keys(nomorSah).length,
    juara: win.length, tingkatSaran: tingkat, nProv: nP, nKota: nK,
    rasio: S.entri ? Math.round(win.length / S.entri * 1000) / 10 : 0,
    win: win.map(function (r) { const a = atl[r.atlet_id] || {}, ev = evs[r.event_id] || {}; return { eid: r.event_id, no: ev.event_no, nomor: evJudul_(ev, jen).replace(/^#\d+ /, ''), rank: r.rank_event, medal: r.medal, nama: a.nama_lengkap || '', sk: a.sekolah_nama || '', kl: a.klub_nama || '', kota: a.kota_asal || '', prov: a.provinsi_asal || '', waktu: r.final_time, baru: r.is_new_record === 1, aid: r.atlet_id, kelas: a.kelas_num, g: a.jenis_kelamin }; }),
    selesai: cfg.fase === 'SELESAI' || (Object.keys(nomorSah).length > 0 && Object.keys(nomorSah).length >= Object.keys(S.nomor).length)
  };
}

// v2.5.0: event dari arsip hasil yang diunggah (tanpa entri web) dikurasi dari TBL_HASIL_ARSIP
function kurArsip_(musim) { return readT_('TBL_HASIL_ARSIP').some(function (r) { return r.musim === musim; }) && !readT_('TBL_REGISTRASI_ENTRI').some(function (e) { return e.musim === musim && e.status_verifikasi === 'VERIFIED'; }); }
function kurSebaran_(K) { // per kab/kota: jumlah satuan pendidikan unik & atlet
  return Object.keys(K).map(function (k) { return { nama: K[k].nama, prov: K[k].prov, sekolah: Object.keys(K[k].sk || {}).length, atlet: K[k].n }; }).sort(function (a, b) { return b.atlet - a.atlet || b.sekolah - a.sekolah || String(a.nama).localeCompare(String(b.nama)); });
}
function kurStatArsip_(musim) {
  const rows = arsipNormal_(musim), jen = idx_(readM_('TBL_MASTER_JENJANG'), 'kode_jenjang'), A = pfOtomatis_()[musim] || {}, JL = {}, jl = function (k) { return JL[k] || (JL[k] = jenLabel_(k)); };
  const S = { atlet: {}, sekolah: {}, klub: {}, kota: {}, jen: {}, nomor: {}, putra: 0, putri: 0 }, rek = {};
  try { rekorDipecah_(musim).forEach(function (x) { rek[nk_(x.nama) + '|' + x.waktu] = 1; }); } catch (e) { }
  rows.forEach(function (r) {
    const n = S.nomor[r.key] || (S.nomor[r.key] = { no: Number(r.no) || 0, nama: (r.label || (r.d + 'm ' + r.s)) + ' ' + jl(r.jk), lab: r.label || (r.d + 'm ' + r.s), g: r.g, jk: r.jk, peserta: 0, juara: 0 }); n.peserta++;
    const ak = nk_(r.nama) + '|' + nk_(r.sk || r.kl); if (S.atlet[ak]) return; S.atlet[ak] = 1; if (r.g === 'PUTRI') S.putri++; else S.putra++;
    const kota = String(r.kota || '-').trim() || '-', kk = kota.toUpperCase(); (S.kota[kk] = S.kota[kk] || { nama: kota, prov: '-', n: 0, sk: {} }).n++;
    if (r.sk) { const sk = nk_(r.sk); (S.sekolah[sk] = S.sekolah[sk] || { nama: r.sk, kota: kota, n: 0 }).n++; S.kota[kk].sk[sk] = 1; }
    if (r.kl) { const kl = nk_(r.kl); (S.klub[kl] = S.klub[kl] || { nama: r.kl, n: 0 }).n++; }
    const j = S.jen[r.jk] || (S.jen[r.jk] = { nama: jl(r.jk), putra: 0, putri: 0 }); if (r.g === 'PUTRI') j.putri++; else j.putra++;
  });
  const urut = function (k) { return (jen[k] || {}).urutan || 99; };
  const NK = Object.keys(S.nomor).sort(function (a, b) { const x = S.nomor[a], y = S.nomor[b]; return (x.no || 9999) - (y.no || 9999) || urut(x.jk) - urut(y.jk) || String(x.g).localeCompare(String(y.g)) || String(x.nama).localeCompare(String(y.nama)); });
  let nx = NK.reduce(function (m, k) { return Math.max(m, S.nomor[k].no || 0); }, 0); NK.forEach(function (k) { if (!S.nomor[k].no) S.nomor[k].no = ++nx; });
  const win = rows.filter(function (r) { return r.medal && r.st === 'OK' && r.rank > 0 && r.rank <= 3; }).map(function (r) { const n = S.nomor[r.key]; n.juara++;
    return { eid: r.key, no: n.no, nomor: n.lab + ' ' + (r.g === 'PUTRI' ? 'Putri' : 'Putra') + ' — ' + jl(r.jk), rank: r.rank, medal: r.medal, nama: r.nama, sk: r.sk || '', kl: r.kl || '', kota: r.kota || '', prov: '', waktu: r.waktu, baru: !!rek[nk_(r.nama) + '|' + r.waktu], aid: '', kelas: r.kelas, g: r.g }; })
    .sort(function (a, b) { return a.no - b.no || a.rank - b.rank; });
  const nK = Object.keys(S.kota).filter(function (k) { return k !== '-'; }).length, nAt = Object.keys(S.atlet).length;
  return {
    musim: musim, sumber: 'IMPOR', atlet: nAt, entri: rows.length, putra: S.putra, putri: S.putri, kontingen: Object.keys(S.sekolah).length + Object.keys(S.klub).length,
    sekolah: Object.keys(S.sekolah).map(function (k) { return S.sekolah[k]; }).sort(function (a, b) { return b.n - a.n; }),
    klub: Object.keys(S.klub).map(function (k) { return S.klub[k]; }).sort(function (a, b) { return b.n - a.n; }),
    kota: Object.keys(S.kota).map(function (k) { return { nama: S.kota[k].nama, prov: S.kota[k].prov, n: S.kota[k].n }; }).sort(function (a, b) { return b.n - a.n; }),
    sebaran: kurSebaran_(S.kota), nSekolah: Object.keys(S.sekolah).length, prov: [],
    jenjang: Object.keys(S.jen).map(function (k) { return Object.assign({ kode: k }, S.jen[k]); }).sort(function (a, b) { return urut(a.kode) - urut(b.kode); }),
    nomor: NK.map(function (k) { const n = S.nomor[k]; return { id: k, no: n.no, nama: n.nama, lab: n.lab, g: n.g, jk: n.jk, peserta: n.peserta, juara: n.juara }; }).sort(function (a, b) { return a.no - b.no; }),
    nomorAktif: NK.length, nomorSah: NK.length, juara: win.length, tingkatSaran: nK >= 4 ? 'Provinsi' : 'Kabupaten/Kota', nProv: 0, nKota: nK,
    rasio: rows.length ? Math.round(win.length / rows.length * 1000) / 10 : 0, win: win, selesai: !!A.final
  };
}
// Daftar nama peserta per musim (web: entri terverifikasi; arsip: nama unik), urut kelompok → putra/putri → nama
function kurPeserta_(musim) {
  const jen = idx_(readM_('TBL_MASTER_JENJANG'), 'kode_jenjang'), urut = function (jk) { return (jen[jk] || {}).urutan || 99; }, JL = {};
  let L = [];
  if (kurArsip_(musim)) {
    const g = {}; arsipNormal_(musim).forEach(function (r) { const k = nk_(r.nama) + '|' + nk_(r.sk || r.kl), o = g[k] || (g[k] = { nama: r.nama, g: r.g, jk: r.jk, sk: r.sk || '', kl: r.kl || '', kota: r.kota || '', prov: '', nisn: '', tgl: '', tmp: '', kelas: r.kelas, nomor: [] }); o.nomor.push({ n: r.label || (r.d + 'm ' + r.s), no: Number(r.no) || 0, w: r.st === 'OK' ? r.waktu : r.st }); });
    L = Object.keys(g).map(function (k) { return g[k]; });
  } else {
    const atl = idx_(readT_('TBL_ATLET'), 'atlet_id'), kont = idx_(readT_('TBL_KONTINGEN'), 'kontingen_id'), evs = idx_(readM_('TBL_MASTER_NOMOR_LOMBA'), 'event_id'), by = {}, res = {};
    readT_('TBL_RACE_RESULTS').forEach(function (r) { if (r.musim === musim && r.status_pengesahan === 'SAH') res[r.atlet_id + '|' + r.event_id] = r; });
    readT_('TBL_REGISTRASI_ENTRI').forEach(function (e) {
      if (e.musim !== musim || e.status_verifikasi !== 'VERIFIED') return; const a = atl[e.atlet_id]; if (!a) return; const k = kont[a.kontingen_id] || {}, ev = evs[e.event_id] || {}, h = res[e.atlet_id + '|' + e.event_id];
      const o = by[a.atlet_id] || (by[a.atlet_id] = { aid: a.atlet_id, nama: a.nama_lengkap, g: a.jenis_kelamin, jk: a.jenjang_kode, sk: a.sekolah_nama || '', kl: a.klub_nama || '', kota: a.kota_asal || k.kota_kabupaten || '', prov: a.provinsi_asal || k.provinsi || '', nisn: a.nisn || '', tgl: a.tanggal_lahir || '', tmp: a.tempat_lahir || '', kelas: a.kelas_num, nomor: [] });
      o.nomor.push({ n: ev.event_name || '', no: ev.event_no || 0, w: h ? (h.status_lomba === 'OK' ? h.final_time : h.status_lomba) : (e.seed_time_entry || 'NT') });
    });
    L = Object.keys(by).map(function (k) { return by[k]; });
  }
  L.forEach(function (o) { o.kel = JL[o.jk] || (JL[o.jk] = jenLabel_(o.jk)); o.nomor.sort(function (a, b) { return a.no - b.no; }); });
  return L.sort(function (a, b) { return urut(a.jk) - urut(b.jk) || String(a.jk).localeCompare(String(b.jk)) || (a.g === b.g ? 0 : a.g === 'PUTRI' ? 1 : -1) || String(a.nama).localeCompare(String(b.nama)); });
}
function kurEvs_(X) { // nomor lomba milik musim yang dikurasi
  const c = cfg_(), M = readM_('TBL_MASTER_NOMOR_LOMBA');
  let L = X.musim === c.musim ? M.filter(function (e) { return e.is_active; }) : M.filter(function (e) { return e.musim === X.musim; });
  if (!L.length) L = X.st.nomor.map(function (n) { return { event_no: n.no, event_name: n.lab || n.nama, gender: n.g, jenjang_kode: n.jk, fee_amount: 0 }; });
  return L.sort(function (x, y) { return x.event_no - y.event_no; });
}
function kurKlas_(X) { return X.st.sumber === 'IMPOR' ? klasemenRows_(arsipNormal_(X.musim)) : hitungKlasemen_(X.musim); }

// ── Kesiapan 13 dokumen penyelenggara (FAQ Kurasi) + prasyarat Instrumen 1A ──
function kurSiap_(d, st) {
  const pan = d.oc.map(function (x) { return String(x.jabatan || '').toLowerCase(); }), ada = function (j) { return pan.some(function (p) { return p.indexOf(j) === 0; }); };
  const inti = ['ketua', 'sekretaris', 'bendahara'].every(ada) && pan.some(function (p) { return p.indexOf('lomba') >= 0 || p.indexOf('pertandingan') >= 0; });
  const ocN = {}; d.oc.forEach(function (x) { if (/^(ketua|sekretaris|bendahara)|lomba|pertandingan/i.test(x.jabatan || '')) ocN[nk_(x.nama)] = (ocN[nk_(x.nama)] || 0) + 1; });
  const rangkap = Object.keys(ocN).some(function (k) { return k && ocN[k] > 1; });
  const juriWil = {}; d.juri.forEach(function (j) { if (j.wilayah) juriWil[nk_(j.wilayah)] = 1; }); const juriInst = {}; d.juri.forEach(function (j) { if (j.instansi) juriInst[nk_(j.instansi)] = 1; });
  const juriOk = d.juri.length >= 3 && d.juri.every(function (j) { return j.nama && (j.lisensi || j.no_lisensi) && j.pengalaman; });
  const o = d.org, a = d.ajang, L = [];
  const add = function (no, nama, ok, info, berkas, wajib) { L.push({ no: no, nama: nama, st: ok === true ? 'ok' : ok === 'warn' ? 'warn' : 'no', info: info, berkas: berkas, wajib: !!wajib }); };
  add(1, 'Pedoman / Juknis penyelenggaraan', !!(a.nama && a.tujuan && st.nomorAktif) || 'warn', 'Dibuat otomatis dari data nomor lomba, persyaratan, dan aturan teknis.', '02 Juknis', true);
  add(2, 'Dokumen kepanitiaan (SK/Surat Tugas)', d.sc.length && inti && !rangkap ? true : (d.oc.length ? 'warn' : false), !d.sc.length ? 'Isi Panitia Pengarah (SC).' : !inti ? 'Panitia Penyelenggara wajib memuat Ketua, Sekretaris, Bendahara, dan Koordinator Lomba.' : rangkap ? 'Ketua, sekretaris, bendahara, dan koordinator lomba harus orang berbeda.' : 'SC & OC lengkap dengan uraian tugas.', '03 SK Panitia', true);
  add(3, 'Kualifikasi juri', juriOk && Object.keys(juriWil).length >= 2 ? true : d.juri.length ? 'warn' : false, !d.juri.length ? 'Isi daftar juri/wasit.' : !juriOk ? 'Minimal 3 juri, masing-masing dengan lisensi/sertifikat dan pengalaman.' : Object.keys(juriWil).length < 2 ? 'Keterwakilan: juri sebaiknya dari beberapa wilayah/instansi.' : d.juri.length + ' juri dari ' + Object.keys(juriWil).length + ' wilayah, ' + Object.keys(juriInst).length + ' instansi.', '04 SK & Kualifikasi Juri', true);
  add(4, 'Informasi tingkatan ajang', a.tingkat && levelOk_(a.tingkat, st) ? true : 'warn', 'Diklaim ' + (a.tingkat || '-') + '. Data peserta: ' + st.nProv + ' provinsi, ' + st.nKota + ' kab/kota → memenuhi tingkat ' + st.tingkatSaran + '.', '05 Laporan Kepesertaan');
  add(5, 'Data lengkap peserta & peta sebaran', st.atlet > 0 || false, st.atlet + ' peserta terverifikasi, ' + st.entri + ' entri, ' + st.sekolah.length + ' sekolah.', '05 Laporan Kepesertaan + Excel');
  add(6, 'Konsistensi frekuensi penyelenggaraan', d.riwayat.length >= 1 && a.frekuensi ? true : 'warn', d.riwayat.length ? d.riwayat.length + ' penyelenggaraan sebelumnya tercatat.' : 'Tambahkan riwayat penyelenggaraan (edisi sebelumnya) bila ada.', '07 Laporan Pelaksanaan');
  add(7, 'Bukti publikasi juara secara online', d.publikasi.some(function (p) { return /^https?:\/\//.test(p.url || ''); }) || false, 'Tautan portal hasil/daftar juara yang dapat diakses publik.', '06 SK Pemenang + 07');
  add(8, 'Dokumentasi pelaksanaan & sarana prasarana', d.dok.album || d.dok.link ? true : 'warn', d.dok.album ? 'Foto dari album "' + d.dok.album + '".' : d.dok.link ? 'Tautan album dokumentasi.' : 'Pilih album Dokumentasi atau isi tautan album Drive.', '07 Laporan Pelaksanaan');
  add(9, 'Sumber pembiayaan (keberlanjutan)', d.biaya.length ? true : false, d.biaya.length + ' sumber dana.', '07 Laporan Pelaksanaan');
  add(10, 'Penghargaan/apresiasi pemenang', d.hadiah.length ? true : false, d.hadiah.length + ' bentuk penghargaan.', '02 Juknis + 07');
  add(11, 'Bukti liputan media', d.media.length ? true : 'warn', d.media.length ? d.media.length + ' liputan.' : 'Tambahkan tautan liputan media (berita daring, TV, media sosial resmi).', '07 Laporan Pelaksanaan');
  add(12, 'Keterlibatan mitra', d.mitra.length ? true : 'warn', d.mitra.length ? d.mitra.length + ' mitra.' : 'Tambahkan mitra/pendukung (dinas, federasi, sponsor) bila ada.', '07 Laporan Pelaksanaan');
  add(13, 'Data pemenang & sertifikat juara', st.juara > 0 || false, st.juara + ' juara dari ' + st.nomorSah + ' nomor yang disahkan.', '06 SK Pemenang + 08 Rekap Sertifikat');
  const prasyarat = L.slice(0, 3).every(function (x) { return x.st === 'ok'; }), ident = !!(o.nama && o.pimpinan && o.alamat && (o.legal_akta || o.legal_sk || o.jenis !== 'Masyarakat'));
  return { list: L, prasyarat: prasyarat, identitas: ident, selesai: st.selesai, skor: Math.round(L.reduce(function (s, x) { return s + (x.st === 'ok' ? 1 : x.st === 'warn' ? 0.5 : 0); }, 0) / L.length * 100) };
}
function levelOk_(t, st) { const r = { 'Kabupaten/Kota': 0, 'Provinsi': 1, 'Nasional': 2, 'Internasional': 3 }; return (r[t] || 0) <= (r[st.tingkatSaran] || 0); }

// ── Perkiraan nilai Instrumen 1A (penyelenggaraan) — alat bantu internal, BUKAN penilaian resmi Puspresnas ──
// Bobot mengikuti komponen Instrumen 1A: penyelenggaraan ajang 45% + cabang ajang 55%. Skor tiap komponen 0–1 diperkirakan dari isian & data lomba.
const KUR_UNSUR = [['Pemerintah', /dinas|kemen|pemerintah|pemda|pemkot|pemkab|pemprov|disdik|dispora|sudin|suku dinas|puspresnas|bpti|balai/i], ['Federasi/organisasi cabor', /prsi|akuatik|aquatic|federasi|koni|pengprov|pengkot|pengkab|pengcab|asosiasi|ikatan|persatuan/i], ['Akademisi', /universitas|institut|politeknik|sekolah tinggi|fakultas|dosen|akademi|guru besar/i], ['Satuan pendidikan', /sekolah|\bsd|\bsmp|\bsma|\bsmk|\bmi\b|\bmts|\bma\b|madrasah|mkks|guru|yayasan pendidikan/i]];
function kurUnsur_(teks) { const t = String(teks || ''); if (!t.trim()) return ''; for (let i = 0; i < KUR_UNSUR.length; i++) if (KUR_UNSUR[i][1].test(t)) return KUR_UNSUR[i][0]; return 'Masyarakat/praktisi'; }
function kurNilai_(d, st, s) {
  s = s || kurSiap_(d, st); const a = d.ajang, it = function (no) { return (s.list.filter(function (x) { return x.no === no; })[0] || {}).st; }, sk = function (v) { return v === 'ok' ? 1 : v === 'warn' ? 0.5 : 0; };
  const url = function (x) { return /^https?:\/\/\S+\.\S+/.test(String(x || '')); }, L = [];
  const add = function (grup, kode, nama, bobot, skor, ket, tip, tab, pra) { skor = Math.max(0, Math.min(1, skor)); L.push({ grup: grup, kode: kode, nama: nama, bobot: bobot, skor: Math.round(skor * 100) / 100, nilai: Math.round(bobot * skor * 10) / 10, ket: ket, tip: skor >= 1 ? '' : tip, tab: tab, pra: !!pra }); };
  // A. Penyelenggaraan ajang (45)
  add('A', 'panitia', 'Kepanitiaan', 15, sk(it(2)), 'SC & OC, jabatan inti dijabat orang berbeda', 'Lengkapi Panitia Pengarah dan Panitia Penyelenggara: Ketua, Sekretaris, Bendahara, Koordinator Lomba (orang berbeda) beserta uraian tugas.', 'pan', true);
  const un = {}; d.sc.concat(d.mitra.map(function (m) { return { instansi: m.nama }; })).forEach(function (x) { const u = kurUnsur_(x.instansi || x.nama); if (u) un[u] = 1; });
  add('A', 'unsur', 'Unsur panitia', 2, Object.keys(un).length / 3, Object.keys(un).join(', ') || 'Belum terbaca', 'Libatkan unsur berbeda di Panitia Pengarah (mis. dinas pendidikan/pemuda olahraga, PRSI/Akuatik, akademisi, perwakilan sekolah) dan tulis instansinya.', 'pan');
  const sel = String(a.seleksi || '1');
  add('A', 'seleksi', 'Tingkatan seleksi', 8, sel === '3' ? 1 : sel === '2' ? 0.75 : 0.5, { '1': 'Satu tahap (timed final)', '2': 'Dua tahap (seleksi/penyisihan + final)', '3': 'Berjenjang ≥3 tahap' }[sel] || '-', 'Ajang dengan seleksi berjenjang (mis. seleksi sekolah/kota → final) bernilai lebih tinggi. Isi "Tahapan seleksi" sesuai pelaksanaan.', 'org');
  add('A', 'sarpras', 'Sarana prasarana', 2, d.dok.album || url(d.dok.link) ? 1 : 0, d.dok.album ? 'Album ' + d.dok.album : url(d.dok.link) ? 'Tautan album' : 'Belum ada bukti', 'Pilih album foto Dokumentasi (kolam, papan hasil, timing) atau isi tautan album.', 'dukung');
  add('A', 'biaya', 'Pembiayaan', 2, d.biaya.length >= 2 ? 1 : d.biaya.length ? 0.5 : 0, d.biaya.length + ' sumber dana', 'Cantumkan lebih dari satu sumber dana (pendaftaran, sponsor/CSR, hibah dinas) untuk menunjukkan keberlanjutan.', 'dukung');
  const hd = d.hadiah.map(function (h) { return (h.peringkat + ' ' + h.bentuk).toLowerCase(); }).join(' '), jh = ['medali', 'piagam|sertifikat', 'trofi|piala', 'uang|beasiswa|tabungan|pembinaan|voucher'].filter(function (k) { return new RegExp(k).test(hd); }).length;
  add('A', 'hadiah', 'Penghargaan', 6, jh / 3, jh + ' bentuk penghargaan', 'Tambahkan bentuk penghargaan (medali, piagam bernomor, trofi juara umum, beasiswa/uang pembinaan bila ada).', 'dukung');
  const md = d.media.filter(function (m) { return url(m.url) || m.judul; }).length;
  add('A', 'media', 'Liputan media', 2, md / 3, md + ' liputan', 'Kumpulkan minimal 3 liputan (berita daring, TV/radio, kanal resmi) dengan tautan.', 'dukung');
  const pb = d.publikasi.filter(function (p) { return url(p.url); }).length;
  add('A', 'publikasi', 'Publikasi juara daring', 3, pb >= 2 ? 1 : pb ? 0.7 : 0, pb + ' tautan', 'Selain portal hasil, publikasikan daftar juara di kanal lain (Instagram/YouTube/laman lembaga) dan cantumkan tautannya.', 'dukung');
  add('A', 'mitra', 'Mitra', 5, d.mitra.length / 3, d.mitra.length + ' mitra', 'Cantumkan mitra/pendukung (dinas, PRSI/Akuatik, sponsor, media partner) beserta bentuk dukungannya; minimal 3.', 'dukung');
  // B. Cabang ajang (55)
  add('B', 'juri', 'Kualifikasi juri', 15, sk(it(3)), d.juri.length + ' juri', 'Minimal 3 juri berlisensi/bersertifikat lengkap dengan rekam jejak, dari beberapa wilayah/instansi.', 'juri', true);
  add('B', 'dokumen', 'Dokumen standar (juknis)', 10, sk(it(1)), 'Juknis dibuat otomatis', 'Lengkapi nama ajang, tujuan, dan nomor lomba agar juknis lengkap.', 'org', true);
  const wil = {}; d.juri.forEach(function (j) { if (j.wilayah) wil[nk_(j.wilayah)] = 1; });
  add('B', 'asaljuri', 'Asal juri', 8, d.juri.length ? Object.keys(wil).length / 3 : 0, Object.keys(wil).length + ' wilayah', 'Hadirkan juri dari minimal 3 wilayah berbeda (sesuai tingkat ajang) dan isi kolom asal wilayah.', 'juri');
  const tg = a.tingkat, u = tg === 'Nasional' || tg === 'Internasional' ? st.nProv : tg === 'Provinsi' ? st.nKota : Math.max(st.nKota, Math.ceil((st.nSekolah || st.sekolah.length) / 4));
  let ky = u >= 8 ? 1 : u >= 4 ? 0.75 : u / 4 * 0.5; if (!levelOk_(tg, st)) ky = Math.min(ky, 0.4);
  add('B', 'ragam', 'Keragaman peserta', 8, ky, (tg === 'Nasional' || tg === 'Internasional' ? st.nProv + ' provinsi' : st.nKota + ' kab/kota') + ' • ' + (st.nSekolah || st.sekolah.length) + ' sekolah', 'Perluas sebaran asal peserta (undangan ke lebih banyak kab/kota/provinsi). Syarat minimal: 4 unit wilayah di bawah tingkat yang diajukan.', 'siap');
  const ed = d.riwayat.length + 1;
  add('B', 'frekuensi', 'Konsistensi frekuensi', 8, (ed >= 4 ? 1 : ed === 3 ? 0.85 : ed === 2 ? 0.65 : 0.35) * (a.frekuensi ? 1 : 0.8), ed + ' edisi tercatat', 'Catat edisi-edisi sebelumnya di Riwayat penyelenggaraan (Isi dari Portofolio) dan jaga jadwal rutin.', 'org');
  const n = st.atlet;
  add('B', 'jumlah', 'Jumlah peserta', 6, n >= 300 ? 1 : n >= 150 ? 0.85 : n >= 75 ? 0.7 : n >= 30 ? 0.5 : n ? 0.3 : 0, n + ' peserta didik', 'Tambah jumlah peserta (target ≥300 peserta didik).', 'siap');
  const tot = Math.round(L.reduce(function (t, x) { return t + x.nilai; }, 0) * 10) / 10, gA = L.filter(function (x) { return x.grup === 'A'; }), gB = L.filter(function (x) { return x.grup === 'B'; }), sum = function (G) { return Math.round(G.reduce(function (t, x) { return t + x.nilai; }, 0) * 10) / 10; };
  const pra = L.filter(function (x) { return x.pra; }).every(function (x) { return x.skor >= 1; });
  const saran = L.filter(function (x) { return x.tip; }).map(function (x) { return { kode: x.kode, nama: x.nama, naik: Math.round((x.bobot - x.nilai) * 10) / 10, tip: x.tip, tab: x.tab, pra: x.pra }; }).sort(function (x, y) { return (y.pra ? 1 : 0) - (x.pra ? 1 : 0) || y.naik - x.naik; });
  return { total: tot, prasyarat: pra, grup: [{ kode: 'A', nama: 'Penyelenggaraan ajang', bobot: 45, nilai: sum(gA) }, { kode: 'B', nama: 'Cabang ajang', bobot: 55, nilai: sum(gB) }], komponen: L, saran: saran, setara: !pra ? 0 : tot >= 85 ? 5 : tot >= 70 ? 4 : tot >= 55 ? 3 : tot >= 40 ? 2 : 1 };
}

// ── Rute ──
function hKurGet_(me, d) {
  const musim = String(d.musim || cfg_().musim), data = kurData_(musim), st = kurStat_(musim);
  const albums = {}; readT_('TBL_GALERI').forEach(function (g) { albums[g.event_label || 'Umum'] = (albums[g.event_label || 'Umum'] || 0) + (g.tipe === 'LINK' ? 0 : 1); });
  const arsip = readT_('TBL_EVENT_ARCHIVE_LOG').map(function (a) { return { tahun: a.season_name, peserta: a.total_atlet }; });
  return ok_({ musim: musim, data: data, stat: Object.assign({}, st, { win: undefined, sekolah: st.sekolah.slice(0, 10), kota: st.kota.slice(0, 15), sebaran: (st.sebaran || []).slice(0, 40), nSekolah: st.nSekolah != null ? st.nSekolah : st.sekolah.length }), siap: kurSiap_(data, st), nilai: kurNilai_(data, st), albums: Object.keys(albums).map(function (k) { return { nama: k, n: albums[k] }; }), arsip: arsip, fase: cfg_().fase });
}
function hKurSimpan_(me, d) {
  const musim = String(d.musim || cfg_().musim), o = kurBersih_(d.data || {}), js = JSON.stringify(o);
  if (js.length > 45000) err_('Data kurasi terlalu panjang. Ringkas teks pengalaman/uraian.');
  cfgSet_(me, (function () { const x = {}; x[kurKey_(musim)] = js; return x; })());
  audit_(me, 'KURASI_SIMPAN', 'Kurasi', musim); const st = kurStat_(musim);
  return ok_({ siap: kurSiap_(o, st), nilai: kurNilai_(o, st) }, 'Data kurasi tersimpan.');
}
function hKurImg_(me, d) {
  const f = d.file || {}, t = d.t === 'cap' ? 'cap' : 'ttd'; if (String(f.mime || '').indexOf('image/') !== 0) err_('Unggah gambar PNG/JPG (latar transparan lebih baik).');
  const file = DriveApp.getFolderById(prop_('FOLDER_DOKUMEN')).createFile(cekFile_(f, t === 'cap' ? 'cap/stempel' : 'tanda tangan').setName('KURASI_' + t.toUpperCase() + '_' + Date.now()));
  const musim = String(d.musim || cfg_().musim), data = kurBersih_(kurData_(musim)), old = data.org[t + '_id'];
  data.org[t + '_id'] = file.getId(); cfgSet_(me, (function () { const x = {}; x[kurKey_(musim)] = JSON.stringify(data); return x; })());
  if (old) { try { DriveApp.getFileById(old).setTrashed(true); } catch (e) { } }
  audit_(me, 'KURASI_GAMBAR', 'Kurasi', t); return ok_({ id: file.getId(), t: t }, t === 'cap' ? 'Cap/stempel tersimpan.' : 'Tanda tangan tersimpan.');
}
const KUR_DOK = {
  '00': ['Daftar_Periksa_Kesiapan', kurHtmlCek_], '01': ['Surat_Permohonan_Kurasi', kurHtmlSurat_], '02': ['Petunjuk_Teknis_Penyelenggaraan', kurHtmlJuknis_],
  '03': ['SK_Panitia_Penyelenggara', kurHtmlSKPanitia_], '04': ['SK_Juri_Kualifikasi_Pakta_Integritas', kurHtmlJuri_], '05': ['Laporan_Kepesertaan_Sebaran', kurHtmlPeserta_],
  '06': ['SK_Penetapan_Pemenang', kurHtmlPemenang_], '07': ['Laporan_Pelaksanaan', kurHtmlLaporan_], '08': ['Rekap_Sertifikat_Juara', kurHtmlRekapSert_],
  '09': ['Daftar_Nama_Peserta', kurHtmlDaftarPeserta_], '10': ['Infografis_Sebaran_Wilayah', kurHtmlInfografis_], '11': ['Rekap_Hasil_Kejuaraan', kurHtmlRekap_]
};
function kurCtx_(musim) { const d = kurData_(musim), st = kurStat_(musim); return { d: d, st: st, c: cfg_(), musim: musim, img: {} }; }
function hKurBuat_(me, d) {
  const musim = String(d.musim || cfg_().musim), j = String(d.jenis || ''), X = kurCtx_(musim), nmA = String(X.d.ajang.nama || 'Ajang').replace(/[^\w]+/g, '_').slice(0, 40);
  if (Array.isArray(d.bagian) && d.bagian.length) X.bagian = d.bagian.map(String);
  if (j === 'ZIP') {
    const blobs = Object.keys(KUR_DOK).map(function (k) { return pdf_(KUR_DOK[k][1](X), k + '_' + KUR_DOK[k][0]); });
    try { blobs.splice(Object.keys(KUR_DOK).indexOf('06') + 1, 0, kurDocxPemenang_(X, '06_' + KUR_DOK['06'][0])); } catch (e) { } // v2.6.2: SK Pemenang juga dalam Word, tepat setelah PDF-nya
    const zip = Utilities.zip(blobs, 'Berkas_Kurasi_' + nmA + '_' + musim + '.zip');
    audit_(me, 'KURASI_ZIP', 'Kurasi', musim); return ok_({ name: zip.getName(), mime: 'application/zip', b64: Utilities.base64Encode(zip.getBytes()) }, 'Paket berkas kurasi siap diunduh.');
  }
  const k = KUR_DOK[j]; if (!k) err_('Jenis berkas tidak dikenal.');
  if (d.format === 'docx') { // v2.6.2: versi Word (dapat diedit) untuk SK Penetapan Pemenang
    if (j !== '06') err_('Versi Word tersedia untuk SK Penetapan Pemenang (berkas 06).');
    const w = kurDocxPemenang_(X, j + '_' + k[0] + '_' + musim); audit_(me, 'KURASI_BERKAS', 'Kurasi', j + ' Word');
    return ok_({ name: w.getName(), mime: DOCX_MIME, b64: Utilities.base64Encode(w.getBytes()) });
  }
  const blob = pdf_(k[1](X), j + '_' + k[0] + '_' + musim); audit_(me, 'KURASI_BERKAS', 'Kurasi', j);
  return ok_({ name: blob.getName(), mime: 'application/pdf', b64: Utilities.base64Encode(blob.getBytes()) });
}
function hKurSert_(me, d) { // sertifikat juara, dibagi per 25 lembar agar konversi PDF tidak terlalu berat
  const musim = String(d.musim || cfg_().musim), X = kurCtx_(musim), per = 25, bag = Math.max(0, toInt_(d.bag, 0)), W = X.st.win, tot = Math.ceil(W.length / per);
  if (!W.length) err_('Belum ada juara yang disahkan.'); if (bag >= tot) err_('Bagian sertifikat tidak ada.');
  const L = W.slice(bag * per, bag * per + per), html = kurPage_(X, L.map(function (w, i) { return (i ? '<div class="pb"></div>' : '') + kurSertHtml_(X, w); }).join(''), true);
  const blob = pdf_(html, 'Sertifikat_Juara_' + musim + '_bagian_' + (bag + 1)); audit_(me, 'KURASI_SERTIFIKAT', 'Kurasi', 'bagian ' + (bag + 1));
  return ok_({ name: blob.getName(), mime: 'application/pdf', b64: Utilities.base64Encode(blob.getBytes()), total: tot, n: L.length });
}
function hKurData_(me, d) { // data mentah untuk Excel lampiran kurasi
  const musim = String(d.musim || cfg_().musim), st = kurStat_(musim), X = { d: kurData_(musim), st: st, c: cfg_(), musim: musim };
  const atl = readT_('TBL_ATLET'), byA = idx_(atl, 'atlet_id'), evs = idx_(readM_('TBL_MASTER_NOMOR_LOMBA'), 'event_id'), jen = idx_(readM_('TBL_MASTER_JENJANG'), 'kode_jenjang'), kont = idx_(readT_('TBL_KONTINGEN'), 'kontingen_id');
  if (st.sumber === 'IMPOR') return ok_({ musim: musim, peserta: kurPeserta_(musim).map(function (p, i) { return { 'No': i + 1, 'Nama Peserta': p.nama, 'Jenis Kelamin': p.g === 'PUTRI' ? 'Perempuan' : 'Laki-laki', 'Kelas': p.kelas === '' || p.kelas == null ? '' : kelasLabel_(p.kelas), 'Kelompok': p.kel, 'Sekolah': p.sk, 'Klub': p.kl, 'Kab/Kota': p.kota, 'Nomor Lomba': p.nomor.map(function (n) { return n.n + ' (' + n.w + ')'; }).join('; ') }; }),
    pemenang: st.win.map(function (w, i) { return { 'No': i + 1, 'Nomor Sertifikat': sertNo_(X, w), 'Nomor Lomba': '#' + w.no + ' ' + w.nomor, 'Peringkat': 'Juara ' + w.rank, 'Medali': w.medal, 'Nama': w.nama, 'Sekolah': w.sk, 'Klub': w.kl, 'Kab/Kota': w.kota, 'Catatan Waktu': w.waktu, 'Rekor Baru': w.baru ? 'Ya' : '' }; }),
    sebaran: st.sebaran.map(function (k) { return { 'Kab/Kota': k.nama, 'Satuan Pendidikan': k.sekolah, 'Jumlah Peserta': k.atlet }; }),
    juri: X.d.juri.map(function (j, i) { return { 'No': i + 1, 'Nama': j.nama, 'Peran': j.peran, 'Lisensi/Sertifikat': j.lisensi, 'No. Lisensi': j.no_lisensi, 'Instansi': j.instansi, 'Asal Wilayah': j.wilayah, 'Pengalaman': j.pengalaman }; }) });
  const ents = readT_('TBL_REGISTRASI_ENTRI').filter(function (e) { return e.musim === musim && e.status_verifikasi === 'VERIFIED'; }), by = {};
  ents.forEach(function (e) { (by[e.atlet_id] = by[e.atlet_id] || []).push(e); });
  const peserta = Object.keys(by).map(function (id, i) { const a = byA[id] || {}, k = kont[a.kontingen_id] || {}; return { 'No': i + 1, 'Nama Peserta': a.nama_lengkap, 'NISN': a.nisn, 'Jenis Kelamin': a.jenis_kelamin === 'PUTRA' ? 'Laki-laki' : 'Perempuan', 'Tempat Lahir': a.tempat_lahir, 'Tanggal Lahir': a.tanggal_lahir, 'Kelas': kelasLabel_(a.kelas_num), 'Kelompok': (jen[a.jenjang_kode] || {}).nama_jenjang || a.jenjang_kode, 'Sekolah': a.sekolah_nama, 'Klub': a.klub_nama, 'Kab/Kota': a.kota_asal || k.kota_kabupaten, 'Provinsi': a.provinsi_asal || k.provinsi, 'Nomor Lomba': by[id].map(function (e) { const ev = evs[e.event_id] || {}; return '#' + ev.event_no + ' ' + ev.event_name; }).join('; ') }; });
  const pemenang = st.win.map(function (w, i) { return { 'No': i + 1, 'Nomor Sertifikat': sertNo_(X, w), 'Nomor Lomba': '#' + w.no + ' ' + w.nomor, 'Peringkat': 'Juara ' + w.rank, 'Medali': w.medal, 'Nama': w.nama, 'Sekolah': w.sk, 'Klub': w.kl, 'Kab/Kota': w.kota, 'Provinsi': w.prov, 'Catatan Waktu': w.waktu, 'Rekor Baru': w.baru ? 'Ya' : '' }; });
  const sebaran = st.sebaran.map(function (k) { return { 'Kab/Kota': k.nama, 'Provinsi': k.prov, 'Satuan Pendidikan': k.sekolah, 'Jumlah Peserta': k.atlet }; });
  const juri = X.d.juri.map(function (j, i) { return { 'No': i + 1, 'Nama': j.nama, 'Peran': j.peran, 'Lisensi/Sertifikat': j.lisensi, 'No. Lisensi': j.no_lisensi, 'Instansi': j.instansi, 'Asal Wilayah': j.wilayah, 'Pengalaman': j.pengalaman }; });
  return ok_({ musim: musim, peserta: peserta, pemenang: pemenang, sebaran: sebaran, juri: juri });
}

// ============================================================
// TEMPLATE BERKAS (tabel + gaya inline agar rapi di konverter PDF Google)
// ============================================================
const KC = { navy: '#0A3D62', navy2: '#13507D', aqua: '#1B7F9E', gold: '#D4A017', ink: '#13202E', mut: '#5B6B7B', ln: '#C9D6E2', soft: '#EEF4F9', gold2: '#FFF6DB' };
function kurCss_() {
  return '<style>@page{margin:16mm 15mm}body{font-family:Arial,Helvetica,sans-serif;color:' + KC.ink + ';font-size:11px;line-height:1.5;margin:0}table{border-collapse:collapse;font-size:11px}' +
    '.pb{page-break-before:always}.c{text-align:center}.r{text-align:right}.j{text-align:justify}.mut{color:' + KC.mut + '}.b{font-weight:bold}' +
    '.t{width:100%;margin:6px 0 12px}.t th{background:' + KC.navy + ';color:#fff;font-size:10px;padding:6px 7px;text-align:left;border:1px solid ' + KC.navy + '}.t td{border:1px solid ' + KC.ln + ';padding:5px 7px;font-size:10.5px;vertical-align:top}.t tr.z td{background:' + KC.soft + '}' +
    '.kv{width:100%;margin:4px 0 12px}.kv td{padding:3px 6px;vertical-align:top;font-size:11px}.kv td.k{width:34%;color:' + KC.mut + '}' +
    'h1{font-size:20px;margin:0}h2{font-size:13.5px;color:' + KC.navy + ';margin:18px 0 6px;padding:4px 0 4px 9px;border-left:4px solid ' + KC.gold + '}h3{font-size:11.5px;margin:12px 0 4px;color:' + KC.navy2 + '}' +
    'ol,ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}p{margin:5px 0}' +
    '.mx td{font-size:9.5px;padding:4px 6px}.mx tr.kel td{background:' + KC.gold2 + ';color:' + KC.navy + ';font-weight:bold;font-size:10px}.mx tr.ev td{background:#E6EEF6;color:' + KC.navy + ';font-weight:bold;font-size:9.5px}.mx .jn{font-weight:bold}.mx .as{color:' + KC.mut + ';font-size:8.5px;line-height:1.35}</style>';
}
function kurImg_(X, id, maxKB) { // gambar Drive → data URI (memakai thumbnail bila besar), dicache per dokumen
  if (!id) return ''; if (X.img[id] !== undefined) return X.img[id];
  let u = ''; try { const f = DriveApp.getFileById(id); let b = f.getBlob(); if (b.getBytes().length > (maxKB || 400) * 1024) { try { b = f.getThumbnail(); } catch (e) { } }
    if (b && b.getBytes().length < 1500000) u = 'data:' + (b.getContentType() || 'image/png') + ';base64,' + Utilities.base64Encode(b.getBytes()); } catch (e) { u = ''; }
  X.img[id] = u; return u;
}
function kurLogos_(X) { return logoList_().filter(function (x) { return x.acara === 1 || x.hasil === 1; }).slice(0, 6).map(function (x) { return kurImg_(X, x.id, 250); }).filter(Boolean); }
function kurPage_(X, body) { return '<!DOCTYPE html><html><head><meta charset="utf-8">' + kurCss_() + '</head><body>' + body + '</body></html>'; }
function kurKop_(X) { // kop surat penyelenggara
  const o = X.d.org, lg = kurLogos_(X);
  return '<table style="width:100%;margin:0 0 4px 0"><tr>' + (lg[0] ? '<td style="width:80px;vertical-align:middle"><img src="' + lg[0] + '" height="64"></td>' : '') +
    '<td style="text-align:center;vertical-align:middle"><div style="font-size:15px;font-weight:bold;color:' + KC.navy + ';letter-spacing:.4px">' + esc_(String(o.nama || X.d.ajang.nama).toUpperCase()) + '</div>' +
    (o.legal_akta || o.legal_sk ? '<div style="font-size:9px;color:' + KC.mut + '">' + esc_([o.legal_akta, o.legal_sk].filter(Boolean).join(' • ')) + '</div>' : '') +
    '<div style="font-size:9.5px">' + esc_(o.alamat) + '</div><div style="font-size:9.5px">' + esc_([o.telp ? 'Telp. ' + o.telp : '', o.email, o.web ? 'Laman: ' + String(o.web).slice(0, 60) : ''].filter(Boolean).join(' | ')) + '</div></td>' +
    (lg[1] ? '<td style="width:80px;vertical-align:middle;text-align:right"><img src="' + lg[1] + '" height="64"></td>' : '') + '</tr></table>' +
    '<div style="border-top:3px solid ' + KC.navy + ';margin:0"></div><div style="border-top:1px solid ' + KC.gold + ';margin:2px 0 12px 0"></div>';
}
function kurSampul_(X, no, judul, sub) { // halaman sampul berkas
  const a = X.d.ajang, o = X.d.org, lg = kurLogos_(X);
  return '<table style="width:100%;height:100%"><tr><td style="background:' + KC.navy + ';padding:26px 28px;color:#fff">' +
    '<div style="font-size:10px;letter-spacing:2px;color:' + KC.gold + ';font-weight:bold">BERKAS PENGAJUAN KURASI AJANG TALENTA • PUSAT PRESTASI NASIONAL</div>' +
    '<div style="font-size:12px;margin-top:4px;color:#CFE3F1">Dokumen ' + no + '</div></td></tr>' +
    '<tr><td style="padding:46px 28px 10px 28px">' + (lg.length ? '<div>' + lg.map(function (u) { return '<img src="' + u + '" height="54" style="margin-right:12px">'; }).join('') + '</div>' : '') +
    '<div style="font-size:30px;font-weight:bold;color:' + KC.navy + ';margin-top:34px;line-height:1.15">' + esc_(judul) + '</div>' +
    '<div style="width:90px;border-top:5px solid ' + KC.gold + ';margin:14px 0"></div>' +
    '<div style="font-size:17px;font-weight:bold">' + esc_(String(a.nama).toUpperCase()) + '</div>' + (a.subjudul ? '<div style="font-size:14px;color:' + KC.navy2 + ';font-weight:bold">' + esc_(String(a.subjudul).toUpperCase()) + '</div>' : '') +
    '<div style="font-size:12px;margin-top:8px;color:' + KC.mut + '">' + esc_(sub || '') + '</div>' +
    '<table class="kv" style="margin-top:40px;width:70%">' + [['Cabang / Bidang', a.cabang + ' / ' + a.bidang], ['Bentuk ajang', a.bentuk], ['Tingkat', a.tingkat], ['Waktu', kurWaktu_(X)], ['Tempat', a.tempat], ['Penyelenggara', o.nama]].map(function (r) { return '<tr><td class="k">' + r[0] + '</td><td><b>' + esc_(r[1]) + '</b></td></tr>'; }).join('') + '</table>' +
    '</td></tr><tr><td style="padding:40px 28px 0 28px;font-size:9.5px;color:' + KC.mut + '">Disusun ' + esc_(tglID_(o.tgl_surat)) + ' • Musim ' + esc_(X.musim) + '</td></tr></table>';
}
function kurWaktu_(X) { const a = X.d.ajang; if (a.tgl_mulai) return tglID_(a.tgl_mulai) + (a.tgl_selesai && a.tgl_selesai !== a.tgl_mulai ? ' s.d. ' + tglID_(a.tgl_selesai) : ''); return a.waktu_teks || X.c.tanggal_teks || '-'; }
function tglID_(s) { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || '')); if (!m) return String(s || ''); const B = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']; return Number(m[3]) + ' ' + B[Number(m[2]) - 1] + ' ' + m[1]; }
function kurTtd_(X, opts) { // blok tanda tangan pimpinan (gambar ttd & cap bila diunggah)
  opts = opts || {}; const o = X.d.org, ttd = kurImg_(X, o.ttd_id, 300), cap = kurImg_(X, o.cap_id, 300);
  return '<table style="width:100%;margin-top:22px;page-break-inside:avoid"><tr><td style="width:52%"></td><td style="text-align:left;font-size:11px">' + esc_(o.kota || 'Jakarta') + ', ' + esc_(tglID_(o.tgl_surat)) + '<br>' + esc_(opts.jab || o.jabatan || 'Ketua') + (opts.lembaga === false ? '' : '<br>' + esc_(opts.nama || o.nama)) +
    '<table style="margin:4px 0"><tr>' + (cap ? '<td style="padding:0"><img src="' + cap + '" height="78"></td>' : '') + '<td style="padding:0;height:74px;vertical-align:middle">' + (ttd ? '<img src="' + ttd + '" height="62">' : '<br><br><br>') + '</td></tr></table>' +
    '<b><u>' + esc_(o.pimpinan || '..............................') + '</u></b>' + (o.nip ? '<br>' + esc_(o.nip) : '') + '</td></tr></table>';
}
function kurT_(head, rows, widths) {
  return '<table class="t"><tr>' + head.map(function (h, i) { return '<th' + (widths && widths[i] ? ' style="width:' + widths[i] + '"' : '') + '>' + h + '</th>'; }).join('') + '</tr>' +
    (rows.length ? rows.map(function (r, i) { return '<tr' + (i % 2 ? ' class="z"' : '') + '>' + r.map(function (c) { return '<td>' + (c == null ? '' : c) + '</td>'; }).join('') + '</tr>'; }).join('') : '<tr><td colspan="' + head.length + '" class="mut c">Belum ada data.</td></tr>') + '</table>';
}
function kurKV_(rows) { return '<table class="kv">' + rows.filter(function (r) { return r[1] !== undefined; }).map(function (r) { return '<tr><td class="k">' + r[0] + '</td><td>: ' + (r[2] ? r[1] : esc_(r[1] || '-')) + '</td></tr>'; }).join('') + '</table>'; }
function kurBar_(n, max, w) { const p = max ? Math.max(2, Math.round(n / max * (w || 100))) : 0; return '<table style="width:100%"><tr><td style="padding:0;width:' + p + '%;background:' + KC.aqua + ';height:9px"></td><td style="padding:0 0 0 5px;font-size:9.5px;width:' + (100 - p) + '%">' + n + '</td></tr></table>'; }
function kurKpi_(L) { return '<table style="width:100%;margin:8px 0 12px"><tr>' + L.map(function (x) { return '<td style="width:' + Math.floor(100 / L.length) + '%;padding:0 4px 0 0"><div style="border:1px solid ' + KC.ln + ';border-top:4px solid ' + (x[2] || KC.navy) + ';padding:8px 10px"><div style="font-size:9px;color:' + KC.mut + ';letter-spacing:.5px">' + x[0] + '</div><div style="font-size:19px;font-weight:bold;color:' + KC.navy + '">' + x[1] + '</div></div></td>'; }).join('') + '</tr></table>'; }
function kurLembaga_(X) { return esc_(X.d.org.nama || '[Nama Lembaga Penyelenggara]'); }
function kurAjang_(X) { const a = X.d.ajang; return esc_(a.nama + (a.subjudul ? ' ' + a.subjudul : '')); }
function kurDasar_(X) {
  const o = X.d.org, L = ['Undang-Undang Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional;', 'Undang-Undang Nomor 11 Tahun 2022 tentang Keolahragaan;', 'Peraturan Pemerintah Nomor 17 Tahun 2010 tentang Pengelolaan dan Penyelenggaraan Pendidikan sebagaimana telah diubah dengan Peraturan Pemerintah Nomor 66 Tahun 2010;', 'Peraturan Menteri Pendidikan Nasional Nomor 34 Tahun 2006 tentang Pembinaan Prestasi Peserta Didik yang Memiliki Potensi Kecerdasan dan/atau Bakat Istimewa;', 'Peraturan Menteri Pendidikan Nasional Nomor 39 Tahun 2008 tentang Pembinaan Kesiswaan;', 'Pedoman Pengelolaan Ajang Talenta Peserta Didik, Pusat Prestasi Nasional (2023);'];
  if (o.legal_akta) L.push('Akta Pendirian ' + o.legal_akta + ';'); if (o.legal_sk) L.push(o.legal_sk + ';');
  return L;
}
function kurOl_(L) { return '<ol>' + L.map(function (x) { return '<li class="j">' + x + '</li>'; }).join('') + '</ol>'; }
function sertNo_(X, w) { const f = (X.d.sert && X.d.sert.format) || '{EV}.{R}/KRP/{TAHUN}'; return f.replace(/\{EV\}/g, ('00' + w.no).slice(-3)).replace(/\{R\}/g, w.rank).replace(/\{TAHUN\}/g, String(X.musim).replace(/[^\w]/g, '')).replace(/\{MUSIM\}/g, X.musim); }
function romawi_(n) { return ['', 'I', 'II', 'III'][n] || n; }

// ── 00 Daftar periksa kesiapan ──
function kurHtmlCek_(X) {
  const s = kurSiap_(X.d, X.st), ic = { ok: '<b style="color:#1E8E5A">✓ Siap</b>', warn: '<b style="color:#B26A00">! Lengkapi</b>', no: '<b style="color:#C0392B">✕ Belum</b>' };
  return kurPage_(X, kurKop_(X) + '<div class="c"><h1 style="color:' + KC.navy + '">DAFTAR PERIKSA KESIAPAN KURASI</h1><div class="mut">' + kurAjang_(X) + ' • Musim ' + esc_(X.musim) + '</div></div>' +
    kurKpi_([['KESIAPAN', s.skor + '%', KC.gold], ['PESERTA', X.st.atlet], ['PROVINSI / KAB-KOTA', X.st.nProv + ' / ' + X.st.nKota], ['TINGKAT TERPENUHI', X.st.tingkatSaran, KC.aqua]]) +
    (s.prasyarat ? '' : '<p style="background:#FDECEA;border-left:4px solid #C0392B;padding:8px 10px"><b>Prasyarat Instrumen 1A belum lengkap.</b> Pedoman/juknis, struktur kepanitiaan, dan kualifikasi juri wajib terpenuhi; jika tidak, ajang dinilai rendah dan tidak memperoleh predikat bintang.</p>') +
    (X.st.selesai ? '' : '<p style="background:#FFF4DB;border-left:4px solid #B26A00;padding:8px 10px">Kurasi diajukan <b>setelah ajang selesai seluruhnya</b>. Masih ada nomor lomba yang belum disahkan.</p>') +
    '<h2>Komponen dokumen penyelenggara (FAQ Kurasi Puspresnas)</h2>' + kurT_(['No', 'Komponen', 'Status', 'Keterangan', 'Berkas'], s.list.map(function (x) { return [x.no, esc_(x.nama) + (x.wajib ? ' <span style="color:' + KC.gold + '">★</span>' : ''), ic[x.st], esc_(x.info), esc_(x.berkas)]; }), ['5%', '27%', '11%', '39%', '18%']) +
    '<p class="mut" style="font-size:9.5px">★ Prasyarat Instrumen 1A. Aspek penilaian kurator: kebermanfaatan, tingkat persaingan, kepesertaan, orientasi penyelenggaraan (nirlaba), dan kewajaran. Predikat: Bintang 5 (85–100), 4 (70–<85), 3 (55–<70), 2 (40–<55), 1 (<40). Daftar periksa ini alat bantu internal dan bukan penilaian resmi Puspresnas.</p>' +
    (function () { const N = kurNilai_(X.d, X.st, s); return '<h2>Perkiraan nilai Instrumen 1A (penyelenggaraan)</h2>' + kurKpi_([['PERKIRAAN NILAI 1A', N.total + ' / 100', KC.gold], ['PENYELENGGARAAN AJANG', N.grup[0].nilai + ' / 45'], ['CABANG AJANG', N.grup[1].nilai + ' / 55', KC.aqua], ['PRASYARAT', N.prasyarat ? 'Terpenuhi' : 'Belum', N.prasyarat ? '#1E8E5A' : '#C0392B']]) +
      kurT_(['Komponen', 'Bobot', 'Perkiraan', 'Dasar perkiraan', 'Langkah peningkatan'], N.komponen.map(function (k) { return [esc_(k.nama) + (k.pra ? ' <span style="color:' + KC.gold + '">★</span>' : ''), k.bobot, '<b>' + k.nilai + '</b>', esc_(k.ket), k.tip ? esc_(k.tip) : '<span style="color:#1E8E5A">Sudah maksimal</span>']; }), ['18%', '7%', '9%', '24%', '42%']) +
      '<p class="mut" style="font-size:9.5px">Nilai akhir kurasi = 50% penyelenggaraan (Instrumen 1A) + 50% kebernilaian yang dinilai kurator. Predikat Bintang 5 membutuhkan nilai akhir 85–100, sehingga kedua bagian perlu mendekati maksimal. Perkiraan ini memakai aturan sederhana dari isian dan data lomba, bukan rubrik resmi.</p>'; })() +
    '<h2>Langkah pengajuan</h2>' + kurOl_(['Pastikan seluruh nomor lomba telah disahkan dan daftar juara dipublikasikan secara daring.', 'Lengkapi berkas 01–08 di modul ini, cetak/tandatangani bila diperlukan, lalu pindai ulang yang bertanda tangan basah.', 'Masuk ke aplikasi Kurasi Prestasi Puspresnas sebagai operator pengusul (penyelenggara), pilih pengajuan kurasi ajang (Instrumen 1A), isi formulir, dan unggah berkas sesuai komponen.', 'Pantau status: Disetujui (lanjut ke kurator), Direvisi (perbaiki dalam 2×24 jam), atau Ditolak (ajukan ulang).', 'Hasil dan predikat bintang diumumkan di SIMT dan dikirim ke email pengusul. Setelah ajang terkurasi, sekolah peserta dapat mengklaim prestasi melalui operator sekolah.']));
}
// ── 01 Surat permohonan ──
function kurHtmlSurat_(X) {
  const o = X.d.org, a = X.d.ajang, st = X.st;
  return kurPage_(X, kurKop_(X) + '<table style="width:100%"><tr><td style="vertical-align:top">' + kurKV_([['Nomor', o.no_surat || '....../......./' + X.musim], ['Lampiran', '1 (satu) berkas'], ['Perihal', '<b>Permohonan Kurasi Ajang Talenta ' + kurAjang_(X) + '</b>', 1]]) + '</td><td class="r" style="vertical-align:top;width:35%">' + esc_(o.kota || 'Jakarta') + ', ' + esc_(tglID_(o.tgl_surat)) + '</td></tr></table>' +
    '<p>Yth.<br><b>Kepala Pusat Prestasi Nasional</b><br>Kementerian Pendidikan Dasar dan Menengah<br>di Jakarta</p>' +
    '<p class="j">Dengan hormat,<br>Dalam rangka mendukung Manajemen Talenta Nasional serta memberikan pengakuan atas prestasi peserta didik, ' + kurLembaga_(X) + ' telah menyelenggarakan <b>' + kurAjang_(X) + '</b> sebagai ajang talenta bidang ' + esc_(a.bidang.toLowerCase()) + ' cabang ' + esc_(a.cabang.toLowerCase()) + ' dengan rincian sebagai berikut:</p>' +
    kurKV_([['Nama ajang', kurAjang_(X), 1], ['Bidang / cabang', a.bidang + ' / ' + a.cabang], ['Bentuk ajang', a.bentuk], ['Tingkat', a.tingkat], ['Metode', a.metode], ['Waktu pelaksanaan', kurWaktu_(X)], ['Tempat', a.tempat], ['Penyelenggaraan ke-', a.edisi || '-'], ['Frekuensi', a.frekuensi], ['Jumlah peserta', st.atlet + ' peserta didik (' + st.entri + ' entri) dari ' + st.sekolah.length + ' satuan pendidikan'], ['Sebaran peserta', st.nKota + ' kabupaten/kota di ' + st.nProv + ' provinsi'], ['Jumlah nomor lomba', st.nomor.length + ' nomor (' + st.juara + ' juara ditetapkan)']]) +
    '<p class="j">Sehubungan dengan hal tersebut, kami mengajukan permohonan <b>kurasi ajang talenta</b> atas penyelenggaraan ajang dimaksud melalui aplikasi kurasi Pusat Prestasi Nasional, dengan melampirkan dokumen pendukung sebagai berikut:</p>' +
    kurOl_(['Petunjuk Teknis Penyelenggaraan;', 'Surat Keputusan Panitia Penyelenggara beserta uraian tugas;', 'Surat Keputusan Dewan Juri, daftar kualifikasi juri, dan pakta integritas juri;', 'Laporan kepesertaan dan peta sebaran asal peserta;', 'Surat Keputusan Penetapan Pemenang beserta daftar juara;', 'Laporan pelaksanaan (dokumentasi sarana prasarana, pembiayaan, penghargaan, publikasi, liputan media, kemitraan, dan keberlanjutan);', 'Rekapitulasi sertifikat juara.']) +
    '<p class="j">Kami menyatakan bahwa seluruh data dan dokumen yang disampaikan adalah benar dan dapat dipertanggungjawabkan. Atas perhatian dan kerja sama Bapak/Ibu, kami sampaikan terima kasih.</p>' + kurTtd_(X));
}
// ── 02 Juknis ──
function kurHtmlJuknis_(X) {
  const a = X.d.ajang, c = X.c, st = X.st, jen = readM_('TBL_MASTER_JENJANG').sort(function (x, y) { return x.urutan - y.urutan; }), evs = kurEvs_(X);
  const fee = evs.map(function (e) { return e.fee_amount; }).filter(Boolean), feeTxt = fee.length ? (Math.min.apply(null, fee) === Math.max.apply(null, fee) ? 'Rp' + Number(fee[0]).toLocaleString('id-ID') : 'Rp' + Math.min.apply(null, fee).toLocaleString('id-ID') + '–Rp' + Math.max.apply(null, fee).toLocaleString('id-ID')) + ' per nomor' : '-';
  const byJ = {}; evs.forEach(function (e) { (byJ[e.jenjang_kode] = byJ[e.jenjang_kode] || []).push(e); });
  let b = kurSampul_(X, '02', 'PETUNJUK TEKNIS PENYELENGGARAAN', 'Acuan penyelenggaraan, kepesertaan, teknis lomba, penjurian, dan penghargaan') + '<div class="pb"></div>';
  b += '<h2>BAB I — PENDAHULUAN</h2><h3>A. Latar Belakang</h3><p class="j">' + kurAjang_(X) + ' merupakan wadah aktualisasi prestasi talenta peserta didik di bidang ' + esc_(a.bidang.toLowerCase()) + ', khususnya cabang ' + esc_(a.cabang.toLowerCase()) + '. Ajang ini diselenggarakan secara terbuka, berjenjang, dan terukur untuk menjaring talenta unggul, membangun sportivitas, serta memberikan pengakuan prestasi yang mendukung karier belajar dan karier profesional peserta didik, sejalan dengan Pedoman Pengelolaan Ajang Talenta Peserta Didik dari Pusat Prestasi Nasional.</p>' +
    '<h3>B. Dasar Hukum</h3>' + kurOl_(kurDasar_(X).map(esc_)) + '<h3>C. Tujuan</h3><p class="j">' + esc_(a.tujuan) + '</p>' +
    '<h3>D. Asas Penyelenggaraan</h3>' + kurOl_(['<b>Inklusi</b>: kesempatan setara bagi seluruh peserta didik tanpa membedakan suku, agama, ras, gender, dan kondisi fisik.', '<b>Bertumbuh</b>: memberi ruang tumbuh kembang peserta didik tanpa intervensi eksploitatif.', '<b>Partisipatif</b>: melibatkan sekolah, klub, orang tua, federasi, dan pemangku kepentingan.', '<b>Berkelanjutan</b>: direncanakan, dilaksanakan, dievaluasi, dan dijamin mutunya secara konsisten.']);
  b += '<h2>BAB II — KETENTUAN UMUM</h2>' + kurKV_([['Nama ajang', kurAjang_(X), 1], ['Penyelenggara', X.d.org.nama], ['Bidang / cabang', a.bidang + ' / ' + a.cabang], ['Bentuk', 'Ajang ' + a.bentuk], ['Tingkat', a.tingkat], ['Metode', a.metode + ' (peserta dan penyelenggara berada di lokasi)'], ['Waktu', kurWaktu_(X)], ['Tempat', a.tempat], ['Frekuensi', a.frekuensi + (a.edisi ? ' • penyelenggaraan ke-' + a.edisi : '')], ['Orientasi', 'Nirlaba (tidak berorientasi komersial)']]);
  b += '<h2>BAB III — KEPESERTAAN</h2><h3>A. Syarat Peserta</h3>' + kurOl_(['Peserta didik aktif jenjang TK, SD, SMP, dan SMA/sederajat yang dibuktikan dengan surat keterangan sekolah.', 'Didaftarkan melalui akun sekolah, akun klub, atau akun pribadi (mandiri) pada portal resmi.', 'Mengikuti kelompok sesuai kelas yang sedang ditempuh (tabel di bawah).', 'Setiap atlet dapat mengikuti maksimal ' + esc_(c.max_individu || 3) + ' nomor lomba perorangan.', 'Melengkapi berkas: ' + esc_(String(c.persyaratan || 'akta kelahiran, foto, dan surat keterangan sekolah').replace(/\n+/g, '; ')) + '.']) +
    kurT_(['Kelompok', 'Kelas', 'Kode'], jen.map(function (j) { return [esc_(j.nama_jenjang), j.kelas_min === j.kelas_max ? kelasLabel_(j.kelas_min) : kelasLabel_(j.kelas_min) + ' – ' + kelasLabel_(j.kelas_max).replace(/^\D+/, ''), esc_(j.kode_jenjang)]; }), ['45%', '35%', '20%']) +
    '<h3>B. Pendaftaran</h3>' + kurOl_(['Pendaftaran dilakukan secara daring melalui portal resmi' + (X.d.org.web ? ' (' + esc_(String(X.d.org.web).slice(0, 80)) + ')' : '') + '.', 'Biaya pendaftaran ' + esc_(feeTxt) + '; bukti bayar diunggah dan diverifikasi panitia.', 'Batas pendaftaran: ' + esc_(c.registrasi_deadline ? tglID_(c.registrasi_deadline) : 'sesuai pengumuman panitia') + '.', 'Peserta yang lolos verifikasi tercantum dalam start list dan buku acara resmi.']);
  b += '<h2>BAB IV — KETENTUAN TEKNIS LOMBA</h2>' + kurOl_(['Perlombaan mengacu pada peraturan renang ' + esc_(a.aturan || 'yang berlaku') + ' dengan penyesuaian kelompok umur pelajar.', 'Kolam ' + esc_(c.jumlah_lintasan || 8) + ' lintasan. Penempatan seri dan lintasan (seeding) berdasarkan catatan waktu terbaik saat pendaftaran; peserta tanpa catatan waktu (NT) ditempatkan pada seri awal.', esc_(a.tahapan), 'Pencatatan waktu hingga 1/100 detik. Peserta yang terlambat, tidak hadir (DNS), atau melakukan pelanggaran teknis didiskualifikasi (DQ) oleh juri.', 'Protes diajukan tertulis oleh pendamping paling lambat 30 menit setelah hasil nomor diumumkan, dan diputuskan oleh Referee (Wasit Utama).', 'Jadwal dan estimasi waktu tiap nomor diterbitkan dalam Buku Acara dan portal resmi.']) +
    '<h3>Nomor Lomba (' + evs.length + ' nomor)</h3>' + kurT_(['Kelompok', 'Nomor lomba'], Object.keys(byJ).map(function (k) { const jj = jen.filter(function (x) { return x.kode_jenjang === k; })[0] || {}; return [esc_(jj.nama_jenjang || k), byJ[k].map(function (e) { return '#' + e.event_no + ' ' + esc_(e.event_name) + ' ' + (e.gender === 'PUTRA' ? 'Pa' : 'Pi'); }).join(' • ')]; }), ['24%', '76%']);
  b += '<h2>BAB V — PENJURIAN</h2>' + kurOl_(['Penilaian dilakukan oleh dewan juri/wasit yang memiliki kompetensi (sertifikat/lisensi, rekam jejak), kualifikasi, dan keterwakilan wilayah/instansi, ditetapkan dengan surat keputusan dan menandatangani pakta integritas.', 'Juri tidak terlibat dalam penyusunan pedoman, petunjuk pelaksanaan, maupun petunjuk teknis ajang.', 'Penjurian berlandaskan prinsip kesetaraan, keadilan, integritas, dan objektivitas.', 'Peringkat ditentukan oleh catatan waktu tercepat pada setiap nomor; hasil disahkan Referee secara digital sebelum dipublikasikan.', 'Kriteria dan hasil penjurian dipublikasikan pada media elektronik yang dapat diakses publik.']);
  b += '<h2>BAB VI — PENGHARGAAN</h2>' + kurT_(['Peringkat', 'Bentuk penghargaan'], X.d.hadiah.map(function (h) { return [esc_(h.peringkat), esc_(h.bentuk)]; }), ['30%', '70%']) + '<p class="j">Perolehan medali dihitung untuk klasemen juara umum (emas ' + esc_(c.poin_emas) + ', perak ' + esc_(c.poin_perak) + ', perunggu ' + esc_(c.poin_perunggu) + ' poin).</p>';
  b += '<h2>BAB VII — PUBLIKASI, PENDATAAN, DAN EVALUASI</h2>' + kurOl_(['Daftar peserta, start list, hasil live, daftar juara, buku acara, dan buku hasil dipublikasikan pada portal resmi dan media sosial penyelenggara.', 'Data peserta, juri, penilaian, dan prestasi dikelola secara elektronik dengan memperhatikan regulasi perlindungan data.', 'Penyelenggara melakukan monitoring dan evaluasi sebagai dasar perbaikan penyelenggaraan berikutnya.']) +
    '<h2>BAB VIII — PENUTUP</h2><p class="j">Petunjuk teknis ini menjadi acuan seluruh pihak. Hal-hal yang belum diatur akan ditetapkan kemudian oleh panitia dan diumumkan secara resmi.</p>' + kurTtd_(X);
  return kurPage_(X, b);
}
// ── 03 SK Panitia ──
function kurSK_(X, no, tentang, menimbang, memutuskan) {
  const o = X.d.org;
  return kurKop_(X) + '<div class="c"><div class="b" style="font-size:13px">KEPUTUSAN ' + esc_(String(o.jabatan || 'KETUA').toUpperCase()) + ' ' + esc_(String(o.nama || '').toUpperCase()) + '</div><div>NOMOR: ' + esc_(no || '......./SK/' + X.musim) + '</div><div class="b" style="margin-top:6px">TENTANG<br>' + tentang + '</div></div>' +
    '<table class="kv" style="margin-top:12px"><tr><td class="k" style="width:18%">Menimbang</td><td>' + kurOl_(menimbang) + '</td></tr><tr><td class="k">Mengingat</td><td>' + kurOl_(kurDasar_(X).map(esc_)) + '</td></tr></table>' +
    '<div class="c b" style="margin:6px 0">MEMUTUSKAN:</div><table class="kv">' + memutuskan.map(function (m) { return '<tr><td class="k b" style="width:18%;color:' + KC.ink + '">' + m[0] + '</td><td class="j">' + m[1] + '</td></tr>'; }).join('') + '</table>' + kurTtd_(X);
}
function kurHtmlSKPanitia_(X) {
  const d = X.d, aj = kurAjang_(X), tugas = function (x) { return esc_(x.tugas || KUR_TUGAS[String(x.jabatan || '').toLowerCase().replace(/\s+/g, ' ').trim()] || KUR_TUGAS[String(x.jabatan || '').toLowerCase().split(' ')[0]] || 'Melaksanakan tugas sesuai bidangnya dan bertanggung jawab kepada Ketua Panitia.'); };
  return kurPage_(X, kurSK_(X, d.org.no_sk_panitia, 'PEMBENTUKAN PANITIA PENGARAH DAN PANITIA PENYELENGGARA<br>' + aj.toUpperCase() + ' TAHUN ' + esc_(X.musim),
    ['bahwa dalam rangka penyelenggaraan ' + aj + ' yang bermutu, kredibel, dan akuntabel diperlukan kepanitiaan yang terdiri atas panitia pengarah dan panitia penyelenggara;', 'bahwa nama-nama yang tercantum dalam lampiran keputusan ini dipandang cakap dan memenuhi syarat untuk melaksanakan tugas;', 'bahwa berdasarkan pertimbangan tersebut perlu menetapkan keputusan tentang pembentukan panitia.'],
    [['KESATU', 'Membentuk Panitia Pengarah (<i>Steering Committee</i>) dan Panitia Penyelenggara (<i>Organizing Committee</i>) ' + aj + ' dengan susunan sebagaimana tercantum dalam Lampiran keputusan ini.'], ['KEDUA', 'Panitia melaksanakan tugas sesuai uraian tugas dalam Lampiran dan bertanggung jawab kepada pimpinan penyelenggara. Setiap anggota tim pelaksana tidak berfungsi ganda.'], ['KETIGA', 'Segala biaya yang timbul akibat keputusan ini dibebankan pada anggaran penyelenggaraan ajang yang sah dan tidak mengikat.'], ['KEEMPAT', 'Keputusan ini berlaku sejak tanggal ditetapkan, dengan ketentuan akan diperbaiki apabila terdapat kekeliruan.']]) +
    '<div class="pb"></div><div class="b">LAMPIRAN I KEPUTUSAN NOMOR ' + esc_(d.org.no_sk_panitia || '......') + '</div><h2>Susunan Panitia Pengarah (Steering Committee)</h2>' + kurT_(['No', 'Nama', 'Jabatan dalam panitia', 'Instansi/unsur'], d.sc.map(function (x, i) { return [i + 1, '<b>' + esc_(x.nama) + '</b>', esc_(x.jabatan), esc_(x.instansi)]; }), ['6%', '34%', '28%', '32%']) +
    '<p class="j mut">Tugas Panitia Pengarah: memberikan arahan kebijakan, menjamin penyelenggaraan sesuai pedoman ajang talenta, serta melakukan pengawasan mutu dan integritas.</p>' +
    '<h2>Susunan Panitia Penyelenggara (Organizing Committee) dan Uraian Tugas</h2>' + kurT_(['No', 'Nama', 'Jabatan', 'Uraian tugas'], d.oc.map(function (x, i) { return [i + 1, '<b>' + esc_(x.nama) + '</b>', esc_(x.jabatan), tugas(x)]; }), ['6%', '26%', '20%', '48%']) + kurTtd_(X));
}
// ── 04 Juri ──
function kurHtmlJuri_(X) {
  const d = X.d, aj = kurAjang_(X), wil = {}; d.juri.forEach(function (j) { if (j.wilayah) wil[nk_(j.wilayah)] = j.wilayah; });
  let b = kurSK_(X, d.org.no_sk_juri, 'PENETAPAN DEWAN JURI DAN WASIT<br>' + aj.toUpperCase() + ' TAHUN ' + esc_(X.musim),
    ['bahwa penilaian pada ajang kompetisi dilakukan oleh juri yang memenuhi aspek kompetensi, kualifikasi, dan keterwakilan;', 'bahwa nama-nama dalam lampiran keputusan ini memiliki sertifikat/lisensi, rekam jejak, dan pengalaman yang sesuai dengan cabang renang;', 'bahwa juri wajib bekerja berdasarkan prinsip kesetaraan, keadilan, integritas, dan objektivitas serta menandatangani pakta integritas.'],
    [['KESATU', 'Menetapkan Dewan Juri dan Wasit ' + aj + ' sebagaimana tercantum dalam Lampiran keputusan ini.'], ['KEDUA', 'Dewan Juri bertugas menilai, mencatat waktu, memutuskan pelanggaran, menetapkan hasil setiap nomor lomba, serta mengesahkan hasil melalui Referee (Wasit Utama).'], ['KETIGA', 'Dewan Juri tidak terlibat dalam penyusunan pedoman, petunjuk pelaksanaan, dan petunjuk teknis ajang, serta wajib menandatangani pakta integritas.'], ['KEEMPAT', 'Keputusan ini berlaku sejak tanggal ditetapkan.']]);
  b += '<div class="pb"></div><div class="b">LAMPIRAN KEPUTUSAN NOMOR ' + esc_(d.org.no_sk_juri || '......') + '</div><h2>Daftar dan Kualifikasi Dewan Juri</h2>' +
    kurKpi_([['JUMLAH JURI', d.juri.length], ['SEBARAN WILAYAH', Object.keys(wil).length, KC.aqua], ['BERLISENSI', d.juri.filter(function (j) { return j.lisensi || j.no_lisensi; }).length, KC.gold]]) +
    kurT_(['No', 'Nama & peran', 'Lisensi / sertifikat', 'Instansi & asal wilayah', 'Pengalaman / rekam jejak'], d.juri.map(function (j, i) { return [i + 1, '<b>' + esc_(j.nama) + '</b><br><span class="mut">' + esc_(j.peran) + '</span>', esc_(j.lisensi) + (j.no_lisensi ? '<br><span class="mut">No. ' + esc_(j.no_lisensi) + '</span>' : ''), esc_(j.instansi) + (j.wilayah ? '<br><span class="mut">' + esc_(j.wilayah) + '</span>' : ''), esc_(j.pengalaman)]; }), ['5%', '24%', '22%', '21%', '28%']) +
    '<p class="mut" style="font-size:9.5px">Lampirkan salinan lisensi/sertifikat dan daftar riwayat hidup setiap juri pada aplikasi kurasi.</p>';
  d.juri.forEach(function (j) {
    b += '<div class="pb"></div>' + kurKop_(X) + '<div class="c b" style="font-size:14px;color:' + KC.navy + '">PAKTA INTEGRITAS JURI</div><div class="c mut">' + aj + ' • ' + esc_(X.musim) + '</div><p style="margin-top:14px">Saya yang bertanda tangan di bawah ini:</p>' +
      kurKV_([['Nama', j.nama], ['Peran', j.peran], ['Lisensi / sertifikat', [j.lisensi, j.no_lisensi].filter(Boolean).join(' No. ')], ['Instansi / asal', [j.instansi, j.wilayah].filter(Boolean).join(', ')]]) +
      '<p>dengan ini menyatakan bahwa dalam melaksanakan tugas sebagai juri/wasit, saya:</p>' + kurOl_(['akan bekerja secara profesional, jujur, objektif, transparan, dan akuntabel;', 'tidak akan meminta atau menerima pemberian dalam bentuk apa pun yang dapat memengaruhi keputusan penilaian;', 'tidak memiliki konflik kepentingan dengan peserta dan akan menyatakan diri tidak menilai apabila terdapat hubungan keluarga atau kepentingan;', 'tidak terlibat dalam penyusunan pedoman, petunjuk pelaksanaan, dan petunjuk teknis ajang;', 'menjaga kerahasiaan proses penilaian sebelum hasil diumumkan secara resmi;', 'bersedia menerima sanksi sesuai ketentuan apabila melanggar pakta integritas ini.']) +
      '<table style="width:100%;margin-top:22px"><tr><td style="width:52%"></td><td>' + esc_(d.org.kota || 'Jakarta') + ', ' + esc_(tglID_(d.ajang.tgl_mulai || d.org.tgl_surat)) + '<br>Yang menyatakan,<table style="margin:6px 0"><tr><td style="border:1px dashed ' + KC.ln + ';width:70px;height:52px;text-align:center;font-size:8px;color:' + KC.mut + '">Meterai<br>10.000</td></tr></table><b><u>' + esc_(j.nama) + '</u></b></td></tr></table>';
  });
  return kurPage_(X, b);
}
// ── 05 Kepesertaan & sebaran ──
function kurHtmlPeserta_(X) {
  const st = X.st, a = X.d.ajang, mx = st.prov.length ? st.prov[0].n : 0, mk = st.kota.length ? st.kota[0].n : 0, mj = Math.max.apply(null, [1].concat(st.jenjang.map(function (j) { return j.putra + j.putri; })));
  const syarat = { 'Kabupaten/Kota': 'minimal 4 kecamatan', 'Provinsi': 'minimal 4 kabupaten/kota', 'Nasional': 'minimal 4 provinsi', 'Internasional': 'minimal 5 negara' }[a.tingkat] || '-';
  let b = kurSampul_(X, '05', 'LAPORAN KEPESERTAAN DAN PETA SEBARAN', 'Data lengkap peserta dan sebaran asal peserta sebagai dasar tingkat ajang') + '<div class="pb"></div>';
  b += '<h2>A. Ringkasan Kepesertaan</h2>' + kurKpi_([['PESERTA DIDIK', st.atlet], ['ENTRI NOMOR', st.entri, KC.aqua], ['SATUAN PENDIDIKAN', st.sekolah.length, KC.gold], ['KAB/KOTA • PROVINSI', st.nKota + ' • ' + st.nProv, KC.navy2]]) +
    kurKV_([['Putra / putri', st.putra + ' / ' + st.putri], ['Akun pendaftar (sekolah/klub/mandiri)', st.kontingen], ['Klub', st.klub.length], ['Tingkat yang diajukan', a.tingkat + ' — syarat pedoman: ' + syarat], ['Tingkat yang terpenuhi data', st.tingkatSaran, 0]]) +
    '<p class="j">' + (levelOk_(a.tingkat, st) ? 'Sebaran peserta <b>memenuhi</b> syarat minimal kepesertaan tingkat ' + esc_(a.tingkat) + ' sesuai Pedoman Pengelolaan Ajang Talenta (Bab III huruf C).' : '<b>Perhatian:</b> sebaran peserta belum memenuhi syarat tingkat ' + esc_(a.tingkat) + '; menurut pedoman, kepesertaan akan dianggap berada di tingkat di bawahnya (' + esc_(st.tingkatSaran) + ').') + '</p>';
  b += '<h2>B. Peta Sebaran per Provinsi</h2>' + kurT_(['Provinsi', 'Kab/Kota', 'Peserta', 'Proporsi'], st.prov.map(function (p) { return [esc_(p.nama), p.kota, '<b>' + p.n + '</b>', kurBar_(p.n, mx)]; }), ['34%', '12%', '12%', '42%']) +
    '<h2>C. Peta Sebaran per Kabupaten/Kota</h2>' + kurT_(['No', 'Kabupaten/Kota', 'Provinsi', 'Peserta', 'Proporsi'], st.kota.map(function (k, i) { return [i + 1, esc_(k.nama), esc_(k.prov), '<b>' + k.n + '</b>', kurBar_(k.n, mk)]; }), ['6%', '30%', '24%', '10%', '30%']) +
    '<h2>D. Peserta per Kelompok dan Jenis Kelamin</h2>' + kurT_(['Kelompok', 'Putra', 'Putri', 'Total', 'Proporsi'], st.jenjang.map(function (j) { return [esc_(j.nama), j.putra, j.putri, '<b>' + (j.putra + j.putri) + '</b>', kurBar_(j.putra + j.putri, mj)]; }), ['30%', '12%', '12%', '12%', '34%']) +
    '<h2>E. Tingkat Persaingan per Nomor Lomba</h2>' + kurT_(['No', 'Nomor lomba', 'Peserta', 'Juara', 'Rasio juara : peserta'], st.nomor.map(function (n) { return ['#' + n.no, esc_(n.nama) + ' ' + (n.g === 'PUTRA' ? 'Putra' : 'Putri'), n.peserta, n.juara, n.peserta && n.juara ? '1 : ' + (Math.round(n.peserta / n.juara * 10) / 10) : '–']; }), ['8%', '50%', '12%', '10%', '20%']) +
    '<p class="mut">Rasio keseluruhan: ' + st.juara + ' juara dari ' + st.entri + ' entri (' + st.rasio + '%).</p>' +
    '<h2>F. Satuan Pendidikan Peserta (' + st.sekolah.length + ')</h2>' + kurT_(['No', 'Satuan pendidikan', 'Kab/Kota', 'Peserta'], st.sekolah.map(function (s, i) { return [i + 1, esc_(s.nama), esc_(s.kota), s.n]; }), ['6%', '54%', '28%', '12%']) +
    '<p class="mut" style="font-size:9.5px">Data lengkap per peserta (nama, NISN, jenis kelamin, kelas, sekolah, kab/kota, provinsi, nomor lomba) tersedia pada lampiran Excel "Data Kurasi" dari modul ini.</p>' + kurTtd_(X);
  return kurPage_(X, b);
}
// ── 06 SK Pemenang ──
// v2.6.2: satu model isi dipakai bersama oleh PDF (HTML) dan Word (.docx), dan selalu memuat Matriks Pemenang (Lampiran I).
// v2.6.4: lampiran = I Daftar Pemenang per Nomor Lomba, II Pemecah Rekor Kejuaraan, III Best Swimmer (tanpa matriks & klasemen).
// Nama, asal, dan nomor sertifikat diambil dari daftar sertifikat (sertList_) agar sama persis dengan sertifikat, termasuk koreksi isian.
function skSertPeta_(m, j) { const o = {}; try { sertList_(m, j).forEach(function (s) { o[s.kode] = s; }); } catch (e) { } return o; }
function skKelompok_(L) { const g = {}, u = []; L.forEach(function (r) { if (!g[r.kel]) { g[r.kel] = { kel: r.kel, u: r.u, i: u.length, rows: [] }; u.push(g[r.kel]); } g[r.kel].rows.push(r); }); return u.sort(function (x, y) { return x.u - y.u || x.i - y.i; }); }
function skPemenang_(X) {
  const st = X.st, m = X.musim, o = X.d.org, a = X.d.ajang, aj = String(a.nama || 'Ajang') + (a.subjudul ? ' ' + a.subjudul : ''), jab = String(o.jabatan || 'Ketua');
  const lembaga = String(o.nama || (/panitia/i.test(jab) ? aj : 'Panitia ' + aj));
  const jenM = {}; try { readM_('TBL_MASTER_JENJANG').forEach(function (j) { jenM[j.kode_jenjang] = j; }); } catch (e) { }
  const urut = function (jk) { return jenM[jk] ? Number(jenM[jk].urutan) || 0 : 99; };
  const kelOf = function (jk) { if (st.sumber !== 'IMPOR' && jenM[jk]) return jenM[jk].nama_jenjang; try { return jenLabel_(jk); } catch (e) { return jk || 'Tanpa kelompok'; } };
  const kode = function (j, ref) { try { return sertKode_(j, m, ref); } catch (e) { return ''; } };
  const gLab = function (g) { return g === 'PUTRI' ? 'Putri' : 'Putra'; };
  const pecah = function (s) { s = String(s || ''); const i = s.lastIndexOf(' — '); return i < 0 ? [s, ''] : [s.slice(0, i), s.slice(i + 3)]; };
  // Lampiran I — juara per nomor (nama/asal terkoreksi + nomor sertifikat dari daftar sertifikat)
  const SJ = skSertPeta_(m, 'JUARA'), SB = skSertPeta_(m, 'BEST'), SR = skSertPeta_(m, 'REKOR');
  const byE = {}, urutE = [];
  st.win.forEach(function (w0) { const s = SJ[kode('JUARA', w0.eid + '|' + w0.rank + '|' + nk_(w0.nama))], w = s ? Object.assign({}, w0, { nama: s.nama, asalK: s.asal, sertNo: s.no }) : w0;
    if (!byE[w.eid]) { byE[w.eid] = []; urutE.push(w.eid); } byE[w.eid].push(w); });
  const jkE = {}; (st.nomor || []).forEach(function (n) { jkE[String(n.id)] = n.jk; });
  const nomor = urutE.map(function (eid) {
    const L = byE[eid].slice().sort(function (x, y) { return (Number(x.rank) || 9) - (Number(y.rank) || 9); }), p = pecah(L[0].nomor), jk = jkE[String(eid)];
    return { kel: p[1] || (jk ? kelOf(jk) : 'Tanpa kelompok'), u: jk ? urut(jk) : 99, no: Number(L[0].no) || 9999, judul: 'Acara ' + L[0].no + ' · ' + p[0], rows: L };
  }).sort(function (x, y) { return x.u - y.u || x.no - y.no; });
  // Lampiran II — pemecah rekor kejuaraan
  let rekor = []; try { rekor = rekorDipecah_(m).map(function (z) { const s = SR[kode('REKOR', String(z.rid))] || {}, sb = z.sebelum;
    return { kel: kelOf(z.jk), u: urut(z.jk), lomba: z.nomor + ' ' + gLab(z.g), kol: z.kol === 'SCM' ? 'Kolam 25 m' : 'Kolam 50 m', nama: s.nama || z.nama, asal: s.asal != null ? String(s.asal) : String(z.kont || ''),
      waktu: z.waktu, kini: !!z.kini, sb: sb ? String(sb.waktu || '') + ' · ' + (sb.nama || '-') + (sb.tahun ? ' (' + sb.tahun + ')' : '') : '', sertNo: s.no || '' }; }); } catch (e) { }
  // Lampiran III — Best Swimmer (gelar resmi yang sudah dikirim dari menu Best Swimmer)
  let best = []; try { best = bsGelar_(m).map(function (x) { const s = SB[kode('BEST', x.jk + '|' + x.g + '|' + nk_(x.nama))] || {};
    return { kel: kelOf(x.jk), u: urut(x.jk), gi: x.g === 'PUTRI' ? 1 : 0, g: gLab(x.g), nama: s.nama || x.nama, asal: s.asal != null ? String(s.asal) : String(x.kont || ''), e: x.e || 0, p: x.p || 0, b: x.b || 0, poin: x.poin || 0, sertNo: s.no || '' }; })
    .sort(function (p, q) { return p.u - q.u || p.gi - q.gi; }); } catch (e) { }
  let mode = 'EMAS'; try { mode = bsMode_(); } catch (e) { }
  const pub = (X.d.publikasi || []).filter(function (p) { return p && p.url; }).slice(0, 3).map(function (p) { return String(p.url); });
  const no = String(o.no_sk_pemenang || '......./SK/' + m), nJ = nomor.reduce(function (s, n) { return s + n.rows.length; }, 0);
  return {
    aj: aj, musim: m, lembaga: lembaga, judul: ('KEPUTUSAN ' + jab + ' ' + lembaga).toUpperCase(), nomor: no, tanggal: tglID_(o.tgl_surat),
    tentang: ['PENETAPAN PEMENANG', (aj + ' TAHUN ' + m).toUpperCase()],
    menimbang: ['bahwa ' + aj + ' telah dilaksanakan pada ' + kurWaktu_(X) + (a.tempat ? ' di ' + a.tempat : '') + ';', 'bahwa hasil setiap nomor lomba telah dinilai oleh Dewan Juri dan disahkan oleh Referee (Wasit Utama);', 'bahwa perlu menetapkan pemenang, pemecah rekor, dan peraih gelar Best Swimmer sebagai dasar pemberian penghargaan dan pengakuan prestasi peserta didik.'],
    mengingat: kurDasar_(X),
    memutuskan: [['KESATU', 'Menetapkan pemenang ' + aj + ' sebanyak **' + nJ + '** juara pada **' + nomor.length + '** nomor lomba sebagaimana tercantum dalam Lampiran I keputusan ini.'],
      ['KEDUA', 'Menetapkan pemecah rekor kejuaraan sebagaimana tercantum dalam Lampiran II dan peraih gelar Best Swimmer sebagaimana tercantum dalam Lampiran III keputusan ini.'],
      ['KETIGA', 'Pemenang, pemecah rekor, dan peraih gelar Best Swimmer berhak atas penghargaan sesuai Petunjuk Teknis Penyelenggaraan dan memperoleh sertifikat/piagam bernomor.'],
      ['KEEMPAT', 'Daftar pemenang dipublikasikan secara daring dan dapat diakses publik' + (pub.length ? ' melalui: ' + pub.join('; ') : '') + '.'],
      ['KELIMA', 'Keputusan ini berlaku sejak tanggal ditetapkan, dengan ketentuan apabila di kemudian hari terdapat kekeliruan akan diperbaiki sebagaimana mestinya.']],
    nJuara: nJ, nNomor: nomor.length, rinciKel: skKelompok_(nomor).map(function (g) { return { kel: g.kel, nomor: g.rows }; }),
    rekor: skKelompok_(rekor), nRekor: rekor.length, best: skKelompok_(best), nBest: best.length,
    catBest: mode === 'TOTAL' ? 'Ditetapkan berdasarkan jumlah seluruh medali, lalu poin prestasi, lalu jumlah emas.' : 'Ditetapkan berdasarkan jumlah medali emas, lalu perak, perunggu, dan poin prestasi.'
  };
}
function skAsal_(w) { return w.asalK != null ? String(w.asalK) : [w.sk, w.kl].filter(Boolean).join(' / '); }
function skNoSert_(X, w) { return w.sertNo || sertNo_(X, w); }
function skMedali_(w) { return w.medal ? String(w.medal).charAt(0) + String(w.medal).slice(1).toLowerCase() : ''; }
const SK_MEDALI = [['Juara I', 'Emas', '#D4A017', '#FBF3D9'], ['Juara II', 'Perak', '#9AA5B1', '#EEF1F4'], ['Juara III', 'Perunggu', '#B87333', '#F7E9DE']];
const SK_BEST_KOSONG = 'Gelar Best Swimmer belum ditetapkan. Tetapkan lewat menu Best Swimmer → Kirim gelar, lalu buat ulang SK ini.';
function skLampHtml_(M, ke, judul) { // kepala lampiran (kanan atas) + judul lampiran di tengah
  const td = 'padding:0 6px 0 0;vertical-align:top;border:0', tv = 'padding:0;vertical-align:top;border:0';
  return '<table style="width:100%;margin-bottom:10px;border:0"><tr><td style="width:50%;border:0"></td><td style="font-size:9.5px;line-height:1.45;border:0;padding:0"><b>LAMPIRAN ' + ke + '</b><br>' + esc_(M.judul) +
    '<table style="font-size:9.5px;margin-top:2px;border:0"><tr><td style="' + td + '">NOMOR</td><td style="' + tv + '">: ' + esc_(M.nomor) + '</td></tr><tr><td style="' + td + '">TANGGAL</td><td style="' + tv + '">: ' + esc_(M.tanggal) + '</td></tr><tr><td style="' + td + '">TENTANG</td><td style="' + tv + '">: ' + esc_(M.tentang.join(' ')) + '</td></tr></table></td></tr></table>' +
    '<div class="c b" style="font-size:13px;color:' + KC.navy + ';margin-top:6px">' + esc_(judul.toUpperCase()) + '</div><div class="c" style="font-size:10px;margin-bottom:10px">' + esc_((M.aj + ' Tahun ' + M.musim).toUpperCase()) + '</div>';
}
function skRinciHtml_(X, M) { // Lampiran I: satu tabel, dikelompokkan per kelompok umur lalu per nomor
  let h = '<table class="t mx"><tr><th style="width:14%">Juara</th><th style="width:22%">Nama peserta</th><th style="width:23%">Satuan pendidikan / klub</th><th style="width:14%">Kab/Kota</th><th style="width:10%">Waktu</th><th style="width:17%">No. sertifikat</th></tr>';
  if (!M.rinciKel.length) h += '<tr><td colspan="6" class="mut c">Belum ada juara yang disahkan.</td></tr>';
  M.rinciKel.forEach(function (g) {
    h += '<tr class="kel"><td colspan="6">' + esc_(g.kel) + '</td></tr>';
    g.nomor.forEach(function (n) {
      h += '<tr class="ev"><td colspan="6">' + esc_(n.judul) + '</td></tr>';
      n.rows.forEach(function (w) { const m = SK_MEDALI[(Number(w.rank) || 1) - 1] || SK_MEDALI[2];
        h += '<tr><td style="background:' + m[3] + '"><b>' + romawi_(w.rank) + '</b> · ' + m[1] + '</td><td><b>' + esc_(w.nama) + '</b>' + (w.baru ? ' <span style="color:' + KC.gold + ';font-size:8px;font-weight:bold">REKOR</span>' : '') + '</td><td>' + esc_(skAsal_(w)) + '</td><td>' + esc_(w.kota) + '</td><td>' + esc_(w.waktu) + '</td><td>' + esc_(skNoSert_(X, w)) + '</td></tr>'; });
    });
  });
  return h + '</table>';
}
function skRekorHtml_(M) { // Lampiran II
  let h = '<table class="t mx"><tr><th style="width:19%">Nomor lomba</th><th style="width:18%">Nama peserta</th><th style="width:18%">Satuan pendidikan / klub</th><th style="width:11.5%">Waktu baru</th><th style="width:15.5%">Rekor sebelumnya</th><th style="width:18%">No. sertifikat</th></tr>';
  if (!M.nRekor) h += '<tr><td colspan="6" class="mut c">Tidak ada rekor kejuaraan yang terpecahkan.</td></tr>';
  M.rekor.forEach(function (g) {
    h += '<tr class="kel"><td colspan="6">' + esc_(g.kel) + '</td></tr>';
    g.rows.forEach(function (r) { h += '<tr><td><b>' + esc_(r.lomba) + '</b><div class="as">' + esc_(r.kol) + '</div></td><td><b>' + esc_(r.nama) + '</b></td><td>' + esc_(r.asal) + '</td><td><b>' + esc_(r.waktu) + '</b>' + (r.kini ? '' : '<div class="as">kemudian terlampaui</div>') + '</td><td>' + (r.sb ? esc_(r.sb) : '<span class="mut">rekor pertama</span>') + '</td><td>' + esc_(r.sertNo) + '</td></tr>'; });
  });
  return h + '</table>';
}
function skBestHtml_(M) { // Lampiran III
  let h = '<table class="t mx"><tr><th style="width:10.5%">Kategori</th><th style="width:19%">Nama peserta</th><th style="width:17.5%">Satuan pendidikan / klub</th>' + [0, 1, 2].map(function (i) { const m = SK_MEDALI[i]; return '<th style="width:' + (i === 2 ? 10.5 : 9) + '%;text-align:center;border-bottom:3px solid ' + m[2] + '">' + m[1] + '</th>'; }).join('') + '<th style="width:7%;text-align:center">Poin</th><th style="width:17.5%">No. sertifikat</th></tr>';
  if (!M.nBest) h += '<tr><td colspan="8" class="mut c">' + esc_(SK_BEST_KOSONG) + '</td></tr>';
  M.best.forEach(function (g) {
    h += '<tr class="kel"><td colspan="8">' + esc_(g.kel) + '</td></tr>';
    g.rows.forEach(function (r) { h += '<tr><td>' + r.g + '</td><td><b>' + esc_(r.nama) + '</b></td><td>' + esc_(r.asal) + '</td><td class="c">' + r.e + '</td><td class="c">' + r.p + '</td><td class="c">' + r.b + '</td><td class="c"><b>' + r.poin + '</b></td><td>' + esc_(r.sertNo) + '</td></tr>'; });
  });
  return h + '</table>' + (M.nBest ? '<p class="mut" style="font-size:9px">' + esc_(M.catBest) + '</p>' : '');
}
function kurHtmlPemenang_(X) {
  const M = skPemenang_(X), rb = function (t) { return esc_(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }, ttd = function () { return kurTtd_(X, { nama: M.lembaga }); };
  let b = kurKop_(X) + '<div class="c"><div class="b" style="font-size:13px">' + esc_(M.judul) + '</div><div>NOMOR: ' + esc_(M.nomor) + '</div><div class="b" style="margin-top:6px">TENTANG<br>' + M.tentang.map(esc_).join('<br>') + '</div></div>' +
    '<table class="kv" style="margin-top:12px"><tr><td class="k" style="width:18%">Menimbang</td><td>' + kurOl_(M.menimbang.map(esc_)) + '</td></tr><tr><td class="k">Mengingat</td><td>' + kurOl_(M.mengingat.map(esc_)) + '</td></tr></table>' +
    '<div class="c b" style="margin:6px 0">MEMUTUSKAN:</div><table class="kv">' + M.memutuskan.map(function (m) { return '<tr><td class="k b" style="width:18%;color:' + KC.ink + '">' + m[0] + '</td><td class="j">' + rb(m[1]) + '</td></tr>'; }).join('') + '</table>' + ttd();
  b += '<div class="pb"></div>' + skLampHtml_(M, 'I', 'Daftar Pemenang per Nomor Lomba') + skRinciHtml_(X, M) + ttd();
  b += '<div class="pb"></div>' + skLampHtml_(M, 'II', 'Pemecah Rekor Kejuaraan') + skRekorHtml_(M) + ttd();
  b += '<div class="pb"></div>' + skLampHtml_(M, 'III', 'Best Swimmer') + skBestHtml_(M) + ttd();
  return kurPage_(X, b);
}

// ── v2.6.2: penulis Word (.docx/OOXML) ringan — dirakit dengan Utilities.zip, tanpa izin atau layanan Google tambahan ──
const DOCX_MIME = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
const DX_W = 9582; // lebar isi A4 (twip) dengan margin kiri 2,2 cm & kanan 1,9 cm
function dxE_(s) { return String(s == null ? '' : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F￾￿]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function dxR_(t, o) { // run teks; \n = baris baru, \t = tab
  o = o || {}; let pr = '';
  if (o.b) pr += '<w:b/><w:bCs/>'; if (o.i) pr += '<w:i/><w:iCs/>'; if (o.c) pr += '<w:color w:val="' + o.c + '"/>';
  if (o.sz) pr += '<w:sz w:val="' + Math.round(o.sz * 2) + '"/><w:szCs w:val="' + Math.round(o.sz * 2) + '"/>'; if (o.u) pr += '<w:u w:val="single"/>';
  return String(t == null ? '' : t).split('\n').map(function (s, i) { return '<w:r>' + (pr ? '<w:rPr>' + pr + '</w:rPr>' : '') + (i ? '<w:br/>' : '') + s.split('\t').map(function (x) { return '<w:t xml:space="preserve">' + dxE_(x) + '</w:t>'; }).join('<w:tab/>') + '</w:r>'; }).join('');
}
function dxRb_(t, o) { return String(t == null ? '' : t).split(/\*\*(.+?)\*\*/).map(function (s, i) { return s ? dxR_(s, i % 2 ? Object.assign({}, o || {}, { b: true }) : o) : ''; }).join(''); } // **tebal**
function dxP_(isi, o) { // paragraf; o: st, keep, pb, bdr, tabs, sp[before,after,line], ind[left,hanging], jc
  o = o || {}; let pr = '';
  if (o.st) pr += '<w:pStyle w:val="' + o.st + '"/>'; if (o.keep) pr += '<w:keepNext/>'; if (o.pb) pr += '<w:pageBreakBefore/>';
  if (o.bdr) pr += '<w:pBdr>' + o.bdr + '</w:pBdr>'; if (o.tabs) pr += '<w:tabs>' + o.tabs.map(function (t) { return '<w:tab w:val="left" w:pos="' + t + '"/>'; }).join('') + '</w:tabs>';
  if (o.sp) pr += '<w:spacing w:before="' + (o.sp[0] || 0) + '" w:after="' + (o.sp[1] || 0) + '"' + (o.sp[2] ? ' w:line="' + o.sp[2] + '" w:lineRule="auto"' : '') + '/>';
  if (o.ind) pr += '<w:ind w:left="' + (o.ind[0] || 0) + '"' + (o.ind[1] ? ' w:hanging="' + o.ind[1] + '"' : '') + '/>';
  if (o.jc) pr += '<w:jc w:val="' + o.jc + '"/>';
  return '<w:p>' + (pr ? '<w:pPr>' + pr + '</w:pPr>' : '') + (isi || '') + '</w:p>';
}
function dxTbl_(kol, baris, o) { // kol: lebar kolom (twip); baris: [{sel:[{x, fill, span, va}], head, keep}]
  o = o || {}; const nol = !!o.tanpaGaris, gc = o.warna || 'C9D6E2', pad = o.pad == null ? 45 : o.pad;
  const bd = ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(function (s) { return '<w:' + s + ' w:val="' + (nol ? 'nil' : 'single') + '"' + (nol ? '' : ' w:sz="4" w:space="0" w:color="' + gc + '"') + '/>'; }).join('');
  const jml = function (L) { return L.reduce(function (a, b) { return a + b; }, 0); };
  let x = '<w:tbl><w:tblPr><w:tblW w:w="' + jml(kol) + '" w:type="dxa"/><w:tblBorders>' + bd + '</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="' + pad + '" w:type="dxa"/><w:left w:w="' + (o.padX == null ? 85 : o.padX) + '" w:type="dxa"/><w:bottom w:w="' + pad + '" w:type="dxa"/><w:right w:w="' + (o.padX == null ? 85 : o.padX) + '" w:type="dxa"/></w:tblCellMar><w:tblLook w:val="04A0"/></w:tblPr><w:tblGrid>' + kol.map(function (w) { return '<w:gridCol w:w="' + w + '"/>'; }).join('') + '</w:tblGrid>';
  baris.forEach(function (r, ri) {
    x += '<w:tr><w:trPr>' + (o.split ? '' : '<w:cantSplit/>') + (r.head ? '<w:tblHeader/>' : '') + '</w:trPr>'; let ci = 0;
    r.sel.forEach(function (c) { const sp = c.span || 1, w = jml(kol.slice(ci, ci + sp)); ci += sp;
      const isi = c.x || dxP_(''); x += '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/>' + (sp > 1 ? '<w:gridSpan w:val="' + sp + '"/>' : '') + (c.bb ? '<w:tcBorders><w:bottom w:val="single" w:sz="24" w:space="0" w:color="' + c.bb + '"/></w:tcBorders>' : '') + (c.fill ? '<w:shd w:val="clear" w:color="auto" w:fill="' + c.fill + '"/>' : '') + (c.va ? '<w:vAlign w:val="' + c.va + '"/>' : '') + '</w:tcPr>' + ((o.utuh && ri < baris.length - 1) || r.keep ? dxKeep_(isi) : isi) + '</w:tc>'; });
    x += '</w:tr>';
  });
  return x + '</w:tbl>';
}
function dxKeep_(x) { return x.replace(/<w:p>(?!<w:pPr>)/g, '<w:p><w:pPr><w:keepNext/></w:pPr>').replace(/<w:p><w:pPr>(?!<w:keepNext\/>)/g, '<w:p><w:pPr><w:keepNext/>'); } // tahan baris tabel tetap bersama baris berikutnya
function dxDim_(b) { // [lebar, tinggi] piksel dari bita PNG / GIF / JPEG
  const u = function (i) { return b[i] & 255; }; let r = null;
  if (b.length > 24 && u(0) === 0x89 && u(1) === 0x50 && u(2) === 0x4E) r = [((u(16) * 256 + u(17)) * 256 + u(18)) * 256 + u(19), ((u(20) * 256 + u(21)) * 256 + u(22)) * 256 + u(23)];
  else if (b.length > 10 && u(0) === 0x47 && u(1) === 0x49 && u(2) === 0x46) r = [u(6) + u(7) * 256, u(8) + u(9) * 256];
  else if (b.length > 4 && u(0) === 0xFF && u(1) === 0xD8) { let i = 2; while (i + 9 < b.length) { if (u(i) !== 0xFF) { i++; continue; } const m = u(i + 1); if (m === 0xD8 || m === 0x01 || (m >= 0xD0 && m <= 0xD7) || m === 0xFF) { i += m === 0xFF ? 1 : 2; continue; }
    if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) { r = [u(i + 7) * 256 + u(i + 8), u(i + 5) * 256 + u(i + 6)]; break; } i += 2 + u(i + 2) * 256 + u(i + 3); } }
  return r && r[0] > 0 && r[1] > 0 ? r : null;
}
function dxImg_(D, uri, hCm, maxWcm) { // gambar inline dari data URI (hasil kurImg_)
  const m = /^data:image\/(png|jpe?g|gif);base64,(.+)$/i.exec(String(uri || '')); if (!m) return '';
  let md = D.map[uri];
  if (!md) { let bytes; try { bytes = Utilities.base64Decode(m[2]); } catch (e) { return ''; } const dim = dxDim_(bytes); if (!dim) return '';
    const ext = /png/i.test(m[1]) ? 'png' : /gif/i.test(m[1]) ? 'gif' : 'jpeg', n = D.media.length + 1; md = D.map[uri] = { rid: 'rIdM' + n, file: 'image' + n + '.' + ext, bytes: bytes, dim: dim }; D.media.push(md); }
  let cy = Math.round(hCm * 360000), cx = Math.round(cy * md.dim[0] / md.dim[1]); if (maxWcm && cx > maxWcm * 360000) { cx = Math.round(maxWcm * 360000); cy = Math.round(cx * md.dim[1] / md.dim[0]); }
  const id = ++D.n;
  return '<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="' + cx + '" cy="' + cy + '"/><wp:docPr id="' + id + '" name="Gambar ' + id + '"/>' +
    '<a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="' + id + '" name="' + md.file + '"/><pic:cNvPicPr/></pic:nvPicPr>' +
    '<pic:blipFill><a:blip r:embed="' + md.rid + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>';
}
function dxPaket_(D, body, nama, judul, kaki) { // rakit paket .docx → Blob
  const X0 = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', NW = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"', NR = 'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
  const REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/', CT = 'application/vnd.openxmlformats-officedocument.wordprocessingml.';
  const fld = function (k) { return '<w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> ' + k + ' </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r>'; };
  const parts = {
    '[Content_Types].xml': X0 + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/><Default Extension="gif" ContentType="image/gif"/>' +
      '<Override PartName="/word/document.xml" ContentType="' + CT + 'document.main+xml"/><Override PartName="/word/styles.xml" ContentType="' + CT + 'styles+xml"/><Override PartName="/word/settings.xml" ContentType="' + CT + 'settings+xml"/><Override PartName="/word/footer1.xml" ContentType="' + CT + 'footer+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>',
    '_rels/.rels': X0 + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + REL + 'officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>',
    'docProps/core.xml': X0 + '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>' + dxE_(judul) + '</dc:title><dc:creator>KRP Pro</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">' + new Date().toISOString().replace(/\.\d+Z$/, 'Z') + '</dcterms:created></cp:coreProperties>',
    'word/_rels/document.xml.rels': X0 + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdS" Type="' + REL + 'styles" Target="styles.xml"/><Relationship Id="rIdT" Type="' + REL + 'settings" Target="settings.xml"/><Relationship Id="rIdF1" Type="' + REL + 'footer" Target="footer1.xml"/>' +
      D.media.map(function (m) { return '<Relationship Id="' + m.rid + '" Type="' + REL + 'image" Target="media/' + m.file + '"/>'; }).join('') + '</Relationships>',
    'word/settings.xml': X0 + '<w:settings ' + NW + '><w:zoom w:percent="100"/><w:defaultTabStop w:val="709"/><w:characterSpacingControl w:val="doNotCompress"/><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat></w:settings>',
    'word/styles.xml': X0 + '<w:styles ' + NW + '><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:eastAsia="Arial" w:cs="Arial"/><w:color w:val="13202E"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="id-ID" w:eastAsia="en-US" w:bidi="ar-SA"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="60" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>' +
      '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>' +
      '<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:pBdr><w:left w:val="single" w:sz="24" w:space="6" w:color="D4A017"/></w:pBdr><w:spacing w:before="240" w:after="100"/><w:ind w:left="140"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:bCs/><w:color w:val="0A3D62"/><w:sz w:val="25"/><w:szCs w:val="25"/></w:rPr></w:style>' +
      '<w:style w:type="paragraph" w:styleId="JudulLampiran"><w:name w:val="Judul Lampiran"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="160" w:after="0"/><w:jc w:val="center"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:bCs/><w:color w:val="0A3D62"/><w:sz w:val="25"/><w:szCs w:val="25"/></w:rPr></w:style>' +
      '<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="180" w:after="60"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:bCs/><w:color w:val="13507D"/><w:sz w:val="20"/><w:szCs w:val="20"/></w:rPr></w:style>' +
      '<w:style w:type="paragraph" w:styleId="Footer"><w:name w:val="footer"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="0"/><w:jc w:val="center"/></w:pPr><w:rPr><w:color w:val="5B6B7B"/><w:sz w:val="16"/><w:szCs w:val="16"/></w:rPr></w:style>' +
      '<w:style w:type="table" w:default="1" w:styleId="TableNormal"><w:name w:val="Normal Table"/><w:uiPriority w:val="99"/><w:semiHidden/><w:tblPr><w:tblInd w:w="0" w:type="dxa"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="108" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style></w:styles>',
    'word/footer1.xml': X0 + '<w:ftr ' + NW + ' ' + NR + '><w:p><w:pPr><w:pStyle w:val="Footer"/></w:pPr><w:r><w:t xml:space="preserve">' + dxE_(kaki || judul) + ' • Halaman </w:t></w:r>' + fld('PAGE') + '<w:r><w:t xml:space="preserve"> dari </w:t></w:r>' + fld('NUMPAGES') + '</w:p></w:ftr>',
    'word/document.xml': X0 + '<w:document ' + NW + ' ' + NR + ' xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"><w:body>' + body + (/<\/w:tbl>$/.test(body) ? dxP_('') : '') +
      '<w:sectPr><w:footerReference w:type="default" r:id="rIdF1"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1021" w:right="1077" w:bottom="1021" w:left="1247" w:header="567" w:footer="454" w:gutter="0"/><w:cols w:space="708"/><w:docGrid w:linePitch="360"/></w:sectPr></w:body></w:document>'
  };
  const blobs = Object.keys(parts).map(function (k) { return Utilities.newBlob('', 'application/xml', k).setDataFromString(parts[k], 'UTF-8'); })
    .concat(D.media.map(function (m) { return Utilities.newBlob(m.bytes, 'image/' + (m.file.split('.').pop()), 'word/media/' + m.file); }));
  return Utilities.zip(blobs, nama + '.docx').setContentType(DOCX_MIME);
}
// Kop surat & blok tanda tangan versi Word (sama isinya dengan kurKop_ / kurTtd_)
function dxKop_(X, D) {
  const o = X.d.org, lg = kurLogos_(X), l0 = lg[0] ? dxImg_(D, lg[0], 1.7, 2.4) : '', l1 = lg[1] ? dxImg_(D, lg[1], 1.7, 2.4) : '', P = dxP_, R = dxR_, s0 = [0, 0, 240];
  const teks = P(R(String(o.nama || X.d.ajang.nama).toUpperCase(), { b: true, sz: 13, c: KC.navy.slice(1) }), { jc: 'center', sp: s0 }) +
    (o.legal_akta || o.legal_sk ? P(R([o.legal_akta, o.legal_sk].filter(Boolean).join(' • '), { sz: 7.5, c: KC.mut.slice(1) }), { jc: 'center', sp: s0 }) : '') +
    (o.alamat ? P(R(o.alamat, { sz: 8.5 }), { jc: 'center', sp: s0 }) : '') +
    P(R([o.telp ? 'Telp. ' + o.telp : '', o.email, o.web ? 'Laman: ' + String(o.web).slice(0, 60) : ''].filter(Boolean).join(' | '), { sz: 8.5 }), { jc: 'center', sp: s0 });
  const sisi = l0 || l1 ? 1500 : 0;
  return (sisi ? dxTbl_([sisi, DX_W - 2 * sisi, sisi], [{ sel: [{ x: P(l0, { sp: s0 }), va: 'center' }, { x: teks, va: 'center' }, { x: P(l1, { jc: 'right', sp: s0 }), va: 'center' }] }], { tanpaGaris: true, pad: 0, padX: 0 }) : teks) +
    P('', { bdr: '<w:bottom w:val="thickThinSmallGap" w:sz="24" w:space="1" w:color="' + KC.navy.slice(1) + '"/>', sp: [0, 200, 120] });
}
function dxTtd_(X, D, nama) {
  const o = X.d.org, ttd = dxImg_(D, kurImg_(X, o.ttd_id, 300), 1.6, 5), cap = dxImg_(D, kurImg_(X, o.cap_id, 300), 2.0, 3.2), P = dxP_, R = dxR_, L = 5200, s = [0, 0];
  return P(R((o.kota || 'Jakarta') + ', ' + tglID_(o.tgl_surat)), { ind: [L], sp: [280, 0], keep: true }) + P(R(o.jabatan || 'Ketua'), { ind: [L], sp: s, keep: true }) +
    P(R(nama || o.nama || ''), { ind: [L], sp: s, keep: true }) + (cap || ttd ? P(cap + (cap && ttd ? R(' ') : '') + ttd, { ind: [L], sp: [60, 60], keep: true }) : P('', { ind: [L], sp: [0, 900], keep: true })) +
    P(R(o.pimpinan || '..............................', { b: true, u: true }), { ind: [L], sp: s, keep: !!o.nip }) + (o.nip ? P(R(o.nip), { ind: [L], sp: s }) : '');
}
function dxLamp_(M, ke, judul) { // kepala lampiran di kanan atas (halaman baru) + judul lampiran di tengah
  const L = 4900, H = 1150, R = dxR_, s = [0, 0];
  return dxP_(R('LAMPIRAN ' + ke, { b: true, sz: 9 }), { pb: true, ind: [L], sp: s }) + dxP_(R(M.judul, { sz: 9 }), { ind: [L], sp: s }) +
    [['NOMOR', M.nomor], ['TANGGAL', M.tanggal], ['TENTANG', M.tentang.join(' ')]].map(function (r) { return dxP_(R(r[0] + '\t: ' + r[1], { sz: 9 }), { ind: [L + H, H], sp: s }); }).join('') +
    dxP_(R(judul.toUpperCase()), { st: 'JudulLampiran', sp: [240, 0] }) + dxP_(R((M.aj + ' Tahun ' + M.musim).toUpperCase(), { sz: 10 }), { jc: 'center', sp: [0, 200], keep: true });
}
function kurDocxPemenang_(X, nama) {
  const M = skPemenang_(X), D = { media: [], map: {}, n: 0 }, P = dxP_, R = dxR_, RB = dxRb_, NV = KC.navy.slice(1), MU = KC.mut.slice(1), GOLD2 = KC.gold2.slice(1), s0 = [0, 0];
  const daftar = function (L) { return L.map(function (t, i) { return P(R((i + 1) + '.\t') + RB(t), { jc: 'both', ind: [400, 400], sp: [0, 50] }); }).join(''); };
  const kv = [1750, 300, DX_W - 2050];
  let b = dxKop_(X, D) + P(R(M.judul, { b: true, sz: 12 }), { jc: 'center', sp: [0, 0] }) + P(R('NOMOR: ' + M.nomor), { jc: 'center', sp: [0, 120] }) +
    P(R('TENTANG', { b: true }), { jc: 'center', sp: s0 }) + P(R(M.tentang.join('\n'), { b: true }), { jc: 'center', sp: [0, 220] });
  b += dxTbl_(kv, [{ sel: [{ x: P(R('Menimbang')) }, { x: P(R(':')) }, { x: daftar(M.menimbang) }] }, { sel: [{ x: P(R('Mengingat')) }, { x: P(R(':')) }, { x: daftar(M.mengingat) }] }], { tanpaGaris: true, pad: 20, padX: 40, split: true });
  b += P(R('MEMUTUSKAN:', { b: true }), { jc: 'center', sp: [180, 120], keep: true });
  b += dxTbl_(kv, M.memutuskan.map(function (m, i) { const kp = i === M.memutuskan.length - 1 ? dxKeep_ : function (x) { return x; }; // diktum terakhir ikut halaman tanda tangan
    return { sel: [{ x: kp(P(R(m[0], { b: true }))) }, { x: kp(P(R(':'))) }, { x: kp(P(RB(m[1]), { jc: 'both' })) }] }; }), { tanpaGaris: true, pad: 30, padX: 40, split: true });
  b += dxTtd_(X, D, M.lembaga);
  const hd = function (t, c, bb) { return { x: P(R(t, { b: true, sz: 8.5, c: 'FFFFFF' }), { jc: c ? 'center' : 'left', sp: s0 }), fill: NV, va: 'center', bb: bb }; };
  const MD = SK_MEDALI.map(function (m) { return { med: m[1], c: m[2].slice(1), t: m[3].slice(1) }; });
  const td = function (t, o, jc) { return P(R(t, Object.assign({ sz: 8.5 }, o || {})), { sp: s0, jc: jc }); }, EV = 'E6EEF6';
  const kosong = function (n, t) { return { sel: [{ span: n, x: P(R(t, { sz: 9, c: MU }), { jc: 'center', sp: s0 }) }] }; };
  const band = function (n, t) { return { keep: true, sel: [{ span: n, fill: GOLD2, x: P(R(t, { b: true, sz: 9, c: NV }), { sp: s0 }) }] }; };
  // Lampiran I — daftar pemenang per nomor: kelompok → acara → juara
  const t1 = [{ head: true, sel: [hd('Juara'), hd('Nama peserta'), hd('Satuan pendidikan / klub'), hd('Kab/Kota'), hd('Waktu'), hd('No. sertifikat')] }];
  if (!M.rinciKel.length) t1.push(kosong(6, 'Belum ada juara yang disahkan.'));
  M.rinciKel.forEach(function (g) {
    t1.push(band(6, g.kel));
    g.nomor.forEach(function (n) {
      t1.push({ keep: true, sel: [{ span: 6, fill: EV, x: P(R(n.judul, { b: true, sz: 8.5, c: NV }), { sp: s0 }) }] });
      n.rows.forEach(function (w, i) { const m = MD[(Number(w.rank) || 1) - 1] || MD[2];
        t1.push({ keep: i < n.rows.length - 1, sel: [{ fill: m.t, x: P(R(romawi_(w.rank), { b: true, sz: 8.5 }) + R(' · ' + m.med, { sz: 8.5 }), { sp: s0 }) }, { x: P(R(w.nama, { b: true, sz: 8.5 }) + (w.baru ? R(' REKOR', { b: true, sz: 7, c: KC.gold.slice(1) }) : ''), { sp: s0 }) }, { x: td(skAsal_(w)) }, { x: td(w.kota) }, { x: td(w.waktu) }, { x: td(skNoSert_(X, w)) }] }); });
    });
  });
  b += dxLamp_(M, 'I', 'Daftar Pemenang per Nomor Lomba') + dxTbl_([1350, 2100, 2182, 1350, 950, 1650], t1) + dxTtd_(X, D, M.lembaga);
  // Lampiran II — pemecah rekor kejuaraan
  const t2 = [{ head: true, sel: [hd('Nomor lomba'), hd('Nama peserta'), hd('Satuan pendidikan / klub'), hd('Waktu baru'), hd('Rekor sebelumnya'), hd('No. sertifikat')] }];
  if (!M.nRekor) t2.push(kosong(6, 'Tidak ada rekor kejuaraan yang terpecahkan.'));
  M.rekor.forEach(function (g) {
    t2.push(band(6, g.kel));
    g.rows.forEach(function (r) { t2.push({ sel: [{ x: P(R(r.lomba, { b: true, sz: 8.5 }), { sp: s0 }) + P(R(r.kol, { sz: 7.5, c: MU }), { sp: s0 }) }, { x: td(r.nama, { b: true }) }, { x: td(r.asal) },
      { x: td(r.waktu, { b: true }) + (r.kini ? '' : P(R('kemudian terlampaui', { sz: 7.5, c: MU }), { sp: s0 })) }, { x: r.sb ? td(r.sb) : td('rekor pertama', { c: MU }) }, { x: td(r.sertNo) }] }); });
  });
  b += dxLamp_(M, 'II', 'Pemecah Rekor Kejuaraan') + dxTbl_([1850, 1700, 1750, 1100, 1482, 1700], t2) + dxTtd_(X, D, M.lembaga);
  // Lampiran III — Best Swimmer
  const t3 = [{ head: true, sel: [hd('Kategori'), hd('Nama peserta'), hd('Satuan pendidikan / klub'), hd('Emas', 1, MD[0].c), hd('Perak', 1, MD[1].c), hd('Perunggu', 1, MD[2].c), hd('Poin', 1), hd('No. sertifikat')] }];
  if (!M.nBest) t3.push(kosong(8, SK_BEST_KOSONG));
  M.best.forEach(function (g) {
    t3.push(band(8, g.kel));
    g.rows.forEach(function (r) { t3.push({ sel: [{ x: td(r.g) }, { x: td(r.nama, { b: true }) }, { x: td(r.asal) }, { x: td(r.e, {}, 'center') }, { x: td(r.p, {}, 'center') }, { x: td(r.b, {}, 'center') }, { x: td(r.poin, { b: true }, 'center') }, { x: td(r.sertNo) }] }); });
  });
  b += dxLamp_(M, 'III', 'Best Swimmer') + dxTbl_([1000, 1850, 1700, 850, 850, 1000, 650, 1682], t3) +
    (M.nBest ? P(R(M.catBest, { sz: 8, c: MU }), { sp: [80, 0], keep: true }) : '') + dxTtd_(X, D, M.lembaga);
  return dxPaket_(D, b, nama, 'SK Penetapan Pemenang ' + M.aj + ' ' + X.musim, 'SK Penetapan Pemenang ' + M.aj + ' ' + X.musim);
}
// ── 07 Laporan pelaksanaan ──
function kurFoto_(X) {
  const al = X.d.dok.album; if (!al) return [];
  return readT_('TBL_GALERI').filter(function (g) { return g.event_label === al && g.tipe !== 'LINK' && g.file_id; }).slice(0, 8).map(function (g) { return { u: kurImg_(X, g.file_id, 180), cap: g.caption }; }).filter(function (x) { return x.u; });
}
function kurHtmlLaporan_(X) {
  const d = X.d, a = d.ajang, st = X.st, c = X.c, f = kurFoto_(X), aj = kurAjang_(X);
  let b = kurSampul_(X, '07', 'LAPORAN PELAKSANAAN AJANG', 'Gambaran penyelenggaraan, sarana prasarana, pembiayaan, penghargaan, publikasi, kemitraan, dan keberlanjutan') + '<div class="pb"></div>';
  b += '<h2>1. Gambaran Umum</h2><p class="j">' + aj + ' diselenggarakan oleh ' + kurLembaga_(X) + ' sebagai ajang ' + esc_(a.bentuk.toLowerCase()) + ' tingkat ' + esc_(a.tingkat.toLowerCase()) + ' pada ' + esc_(kurWaktu_(X)) + ' di ' + esc_(a.tempat) + '. Ajang diikuti <b>' + st.atlet + '</b> peserta didik dari <b>' + st.sekolah.length + '</b> satuan pendidikan di <b>' + st.nKota + '</b> kabupaten/kota (' + st.nProv + ' provinsi), mempertandingkan <b>' + st.nomor.length + '</b> nomor lomba dengan <b>' + st.juara + '</b> juara.</p>' +
    kurKpi_([['PESERTA', st.atlet], ['NOMOR LOMBA', st.nomor.length, KC.aqua], ['JURI/WASIT', d.juri.length, KC.gold], ['PANITIA', d.sc.length + d.oc.length, KC.navy2]]) + '<p class="j"><b>Tujuan:</b> ' + esc_(a.tujuan) + '</p>';
  b += '<h2>2. Pelaksanaan</h2>' + kurKV_([['Metode', a.metode], ['Tahapan', a.tahapan], ['Sistem informasi', 'Pendaftaran daring, verifikasi berkas, start list otomatis, hasil live, pengesahan digital Referee, buku acara & buku hasil'], ['Nomor yang disahkan', st.nomorSah + ' dari ' + st.nomor.length + ' nomor'], ['Rekor baru', st.win.filter(function (w) { return w.baru; }).length + ' rekor kejuaraan']]);
  b += '<h2>3. Sarana dan Prasarana</h2>' + kurOl_(['<b>Utama:</b> kolam renang ' + esc_(c.jumlah_lintasan || 8) + ' lintasan di ' + esc_(a.tempat) + ', perangkat start dan pencatat waktu, papan hasil, area juri.', '<b>Pendukung:</b> sistem informasi daring (pendaftaran, start list, hasil live), area pemanasan, ruang tunggu peserta, pos kesehatan, tata suara, area penyerahan penghargaan.']) +
    (f.length ? '<h3>Dokumentasi</h3><table style="width:100%">' + [0, 2, 4, 6].map(function (i) { return f[i] ? '<tr>' + [f[i], f[i + 1]].map(function (x) { return '<td style="width:50%;padding:4px;vertical-align:top">' + (x ? '<div style="text-align:center;background:#F4F7FA"><img src="' + x.u + '" height="180" style="max-width:100%"></div><div class="mut" style="font-size:9px">' + esc_(x.cap || '') + '</div>' : '') + '</td>'; }).join('') + '</tr>' : ''; }).join('') + '</table>' : '') +
    (d.dok.link ? '<p>Album dokumentasi lengkap: ' + esc_(d.dok.link) + '</p>' : '');
  b += '<h2>4. Pembiayaan dan Orientasi Penyelenggaraan</h2>' + kurT_(['No', 'Sumber dana', 'Keterangan'], d.biaya.map(function (x, i) { return [i + 1, '<b>' + esc_(x.sumber) + '</b>', esc_(x.ket)]; }), ['6%', '40%', '54%']) + '<p class="j">' + esc_(d.nirlaba) + '</p>';
  b += '<h2>5. Penghargaan</h2>' + kurT_(['Peringkat', 'Bentuk penghargaan'], d.hadiah.map(function (h) { return [esc_(h.peringkat), esc_(h.bentuk)]; }), ['30%', '70%']);
  b += '<h2>6. Publikasi Hasil (Akuntabilitas Publik)</h2>' + kurT_(['No', 'Publikasi', 'Tautan'], d.publikasi.map(function (p, i) { return [i + 1, esc_(p.judul), esc_(p.url)]; }), ['6%', '34%', '60%']);
  b += '<h2>7. Liputan Media</h2>' + kurT_(['No', 'Media', 'Judul liputan', 'Tanggal', 'Tautan'], d.media.map(function (m, i) { return [i + 1, '<b>' + esc_(m.media) + '</b>', esc_(m.judul), esc_(tglID_(m.tanggal)), esc_(m.url)]; }), ['5%', '17%', '33%', '13%', '32%']);
  b += '<h2>8. Kemitraan</h2>' + kurT_(['No', 'Mitra', 'Bentuk dukungan'], d.mitra.map(function (m, i) { return [i + 1, '<b>' + esc_(m.nama) + '</b>', esc_(m.bentuk)]; }), ['6%', '40%', '54%']);
  b += '<h2>9. Keberlanjutan dan Frekuensi Penyelenggaraan</h2>' + kurKV_([['Frekuensi', a.frekuensi], ['Tahun pertama', a.tahun_awal || '-'], ['Penyelenggaraan ke-', a.edisi || '-']]) +
    kurT_(['No', 'Tahun/edisi', 'Tempat', 'Jumlah peserta'], d.riwayat.concat([{ tahun: X.musim + ' (saat ini)', tempat: a.tempat, peserta: st.atlet }]).map(function (r, i) { return [i + 1, esc_(r.tahun) + (r.edisi ? ' • ke-' + esc_(r.edisi) : ''), esc_(r.tempat), esc_(r.peserta)]; }), ['6%', '30%', '40%', '24%']);
  b += '<h2>10. Monitoring dan Evaluasi</h2>' + kurOl_(['Data peserta, penilaian, dan prestasi dikumpulkan dan diolah secara elektronik melalui sistem informasi ajang.', 'Seluruh hasil disahkan Referee sebelum dipublikasikan; perubahan hasil tercatat dalam log audit.', esc_(a.catatan_kendala || 'Evaluasi pelaksanaan menjadi dasar perbaikan jadwal, layanan pendaftaran, dan kualitas penjurian pada penyelenggaraan berikutnya.')]) +
    '<h2>11. Penutup</h2><p class="j">Demikian laporan pelaksanaan ' + aj + ' ini disusun sebagai bentuk akuntabilitas penyelenggaraan dan kelengkapan pengajuan kurasi ajang talenta kepada Pusat Prestasi Nasional.</p>' + kurTtd_(X);
  return kurPage_(X, b);
}
// ── 08 Rekap sertifikat ──
function kurHtmlRekapSert_(X) {
  const st = X.st;
  return kurPage_(X, kurKop_(X) + '<div class="c"><h1 style="color:' + KC.navy + '">REKAPITULASI SERTIFIKAT JUARA</h1><div class="mut">' + kurAjang_(X) + ' • ' + esc_(kurWaktu_(X)) + '</div></div>' +
    kurKpi_([['SERTIFIKAT JUARA', st.juara], ['JUARA I', st.win.filter(function (w) { return w.rank === 1; }).length, KC.gold], ['JUARA II', st.win.filter(function (w) { return w.rank === 2; }).length, '#8C9AA8'], ['JUARA III', st.win.filter(function (w) { return w.rank === 3; }).length, '#B0703C']]) +
    kurT_(['No', 'Nomor sertifikat', 'Nama', 'Nomor lomba', 'Juara', 'Satuan pendidikan', 'Kab/Kota'], st.win.map(function (w, i) { return [i + 1, '<b>' + esc_(sertNo_(X, w)) + '</b>', esc_(w.nama), '#' + w.no + ' ' + esc_(w.nomor), romawi_(w.rank), esc_(w.sk || w.kl), esc_(w.kota)]; }), ['5%', '17%', '19%', '25%', '7%', '17%', '10%']) +
    '<p class="mut" style="font-size:9.5px">Setiap sertifikat memuat nomor unik, nama peserta, satuan pendidikan, nomor lomba, peringkat, nama ajang, tingkat, waktu dan tempat, serta tanda tangan pimpinan penyelenggara. Berkas sertifikat juara dapat diunduh per bagian dari modul Kurasi.</p>' + kurTtd_(X));
}
// ── 09 Daftar nama peserta (A4 mendatar) ──
const KUR_LANDSCAPE = '<style>@page{size:A4 landscape;margin:11mm 11mm}</style>';
function kurLandscape_(html) { return html.replace('</head>', KUR_LANDSCAPE + '</head>'); }
function kurHtmlDaftarPeserta_(X) {
  const L = kurPeserta_(X.musim), a = X.d.ajang, sk = {}, pa = L.filter(function (p) { return p.g !== 'PUTRI'; }).length; L.forEach(function (p) { if (p.sk) sk[nk_(p.sk)] = 1; });
  const kel = {}; L.forEach(function (p) { kel[p.kel] = (kel[p.kel] || 0) + 1; });
  const b = kurKop_(X) + '<div class="c"><div style="font-size:19px;font-weight:bold;color:' + KC.navy + ';letter-spacing:1px">DAFTAR NAMA PESERTA</div><div class="b" style="font-size:13px">' + kurAjang_(X).toUpperCase() + '</div>' +
    '<div style="font-size:11px">' + esc_(String(a.tempat || '').toUpperCase()) + (a.tempat ? ' • ' : '') + esc_(kurWaktu_(X).toUpperCase()) + '</div></div>' +
    kurKpi_([['PESERTA DIDIK', L.length], ['PUTRA / PUTRI', pa + ' / ' + (L.length - pa), KC.aqua], ['SATUAN PENDIDIKAN', Object.keys(sk).length, KC.gold], ['KAB/KOTA', X.st.nKota, KC.navy2], ['KELOMPOK', Object.keys(kel).length, '#5B6B7B']]) +
    kurT_(['No', 'Nama Lengkap', 'Jenis Kelamin', 'Kelompok', 'Asal Sekolah / Klub', 'Wilayah', 'Nomor Lomba &amp; Catatan Waktu'], L.map(function (p, i) {
      return [i + 1, '<b>' + esc_(String(p.nama || '').toUpperCase()) + '</b>', p.g === 'PUTRI' ? 'Perempuan (Putri)' : 'Laki-laki (Putra)', esc_(p.kel), esc_(p.sk || p.kl) + (p.sk && p.kl ? '<br><span class="mut">' + esc_(p.kl) + '</span>' : ''), esc_(p.kota || '-'), p.nomor.map(function (n) { return esc_(n.n) + ' <span class="mut">(' + esc_(n.w || 'NT') + ')</span>'; }).join('<br>')];
    }), ['4%', '19%', '10%', '15%', '20%', '10%', '22%']) +
    '<p class="mut" style="font-size:9px">Catatan waktu: hasil resmi lomba bila sudah disahkan, atau waktu entri sebelum lomba. NT = tanpa catatan waktu; DQ/DNS/DNF = status hasil. Data lengkap (NISN, tempat & tanggal lahir) tersedia pada lampiran Excel Data Kurasi.</p>' + kurTtd_(X);
  return kurLandscape_(kurPage_(X, b));
}
// ── 10 Infografis sebaran wilayah (A4 mendatar, siap dibagikan) ──
function kurHtmlInfografis_(X) {
  const st = X.st, a = X.d.ajang, S = (st.sebaran || []).filter(function (s) { return s.atlet > 0; }), top = S.slice(0, 16), sisa = S.slice(16), nS = st.nSekolah != null ? st.nSekolah : st.sekolah.length;
  if (sisa.length) top.push({ nama: 'Lainnya (' + sisa.length + ' wilayah)', sekolah: sisa.reduce(function (t, x) { return t + x.sekolah; }, 0), atlet: sisa.reduce(function (t, x) { return t + x.atlet; }, 0) });
  const mx = Math.max.apply(null, [1].concat(top.map(function (s) { return s.atlet; })));
  const bar = function (n, c, tx) { const p = Math.max(3, Math.round(n / mx * 82)); return '<table style="width:100%"><tr><td style="padding:0;width:' + p + '%;background:' + c + ';height:14px;border-radius:7px"></td><td style="padding:0 0 0 6px;font-size:11px;font-weight:bold;color:' + tx + ';width:' + (100 - p) + '%">' + n + '</td></tr></table>'; };
  const rows = top.map(function (s, i) { return '<tr' + (i % 2 ? ' style="background:#F4F8FB"' : '') + '><td style="padding:4px 8px;font-size:10.5px;font-weight:bold;text-align:right;width:24%;color:' + KC.navy + '">' + esc_(String(s.nama).toUpperCase()) + '</td><td style="padding:4px 6px;width:38%">' + bar(s.sekolah, '#1F6FD1', '#1F6FD1') + '</td><td style="padding:4px 6px;width:38%">' + bar(s.atlet, '#F2B705', '#9A6B00') + '</td></tr>'; }).join('');
  const kel = st.jenjang.map(function (j) { return '<tr><td style="padding:2px 4px;font-size:9.5px">' + esc_(j.nama) + '</td><td style="padding:2px 4px;font-size:9.5px;text-align:right"><b>' + (j.putra + j.putri) + '</b></td></tr>'; }).join('');
  const sk = st.sekolah.slice(0, 8).map(function (x, i) { return '<tr><td style="padding:2px 4px;font-size:9.5px">' + (i + 1) + '. ' + esc_(x.nama) + '</td><td style="padding:2px 4px;font-size:9.5px;text-align:right"><b>' + x.n + '</b></td></tr>'; }).join('');
  const b = '<table style="width:100%"><tr><td style="background:' + KC.navy + ';padding:16px 22px;color:#fff"><div style="font-size:10px;letter-spacing:2px;color:' + KC.gold + ';font-weight:bold">INFOGRAFIS KEPESERTAAN</div>' +
    '<div style="font-size:24px;font-weight:bold;margin-top:2px">SEBARAN WILAYAH SEKOLAH &amp; PESERTA</div><div style="font-size:14px;font-weight:bold;color:#CFE3F1">' + kurAjang_(X).toUpperCase() + '</div>' +
    '<div style="font-size:11px;color:#CFE3F1;margin-top:3px">' + esc_(kurWaktu_(X)) + (a.tempat ? ' • ' + esc_(a.tempat) : '') + ' • Tingkat ' + esc_(a.tingkat) + '</div></td></tr></table>' +
    kurKpi_([['SATUAN PENDIDIKAN', nS, '#1F6FD1'], ['PESERTA DIDIK', st.atlet, '#F2B705'], ['KABUPATEN/KOTA', st.nKota, KC.aqua], ['PUTRA / PUTRI', st.putra + ' / ' + st.putri, KC.navy2], ['NOMOR LOMBA', st.nomor.length, '#5B6B7B']]) +
    '<table style="width:100%"><tr><td style="width:70%;vertical-align:top;padding-right:10px"><table style="width:100%;border-collapse:collapse"><tr><td></td><td style="font-size:9.5px;font-weight:bold;color:#1F6FD1;padding:0 6px">■ SEKOLAH</td><td style="font-size:9.5px;font-weight:bold;color:#9A6B00;padding:0 6px">■ ATLET</td></tr>' + rows + '</table></td>' +
    '<td style="width:30%;vertical-align:top"><div style="border:1px solid ' + KC.ln + ';border-top:4px solid ' + KC.gold + ';padding:8px 10px"><div style="font-size:9px;color:' + KC.mut + ';letter-spacing:.5px;font-weight:bold">PESERTA PER KELOMPOK</div><table style="width:100%">' + kel + '</table></div>' +
    '<div style="border:1px solid ' + KC.ln + ';border-top:4px solid ' + KC.aqua + ';padding:8px 10px;margin-top:8px"><div style="font-size:9px;color:' + KC.mut + ';letter-spacing:.5px;font-weight:bold">SEKOLAH DENGAN PESERTA TERBANYAK</div><table style="width:100%">' + sk + '</table></div></td></tr></table>' +
    '<table style="width:100%;margin-top:10px"><tr><td style="background:' + KC.navy + ';color:#fff;text-align:center;padding:9px;font-size:14px;font-weight:bold;letter-spacing:.5px">TOTAL PESERTA: <span style="color:' + KC.gold + '">' + nS + ' SATUAN PENDIDIKAN</span> &amp; <span style="color:' + KC.gold + '">' + st.atlet + ' ATLET</span> DARI ' + st.nKota + ' KABUPATEN/KOTA</td></tr></table>' +
    '<p class="mut c" style="font-size:8.5px;margin-top:4px">Satuan pendidikan dihitung unik per nama; atlet dihitung unik per orang. Sumber: data pendaftaran terverifikasi/hasil resmi ' + esc_(kurLembaga_(X)) + '.</p>';
  return kurLandscape_(kurPage_(X, b));
}
// ── 11 Rekap hasil kejuaraan: kepesertaan (sebaran, kelompok, sekolah) + juara umum, pemecah rekor, best swimmer, per kelompok ──
// v2.6.0: X.bagian (opsional) memilih bagian yang dicetak: angka, sebaran, kelompok, sekolah, umum, rekor, best, perkel.
function kurHtmlRekap_(X) {
  const R = rekapFix_(rekapEvent_(X.musim)), G = function (g) { return g === 'PUTRI' ? 'Putri' : 'Putra'; }, on = function (k) { return !X.bagian || X.bagian.indexOf(k) >= 0; }, A = R.angka;
  let hf = 0; const H = function (t) { return '<h2>' + 'ABCDEFGHIJ'.charAt(hf++) + '. ' + t + '</h2>'; };
  const kt = function (L) { return kurT_(['#', 'Nama', 'Kab/Kota', 'Emas', 'Perak', 'Perunggu', 'Poin'], L.slice(0, 10).map(function (x, i) { return [i + 1, '<b>' + esc_(x.nama) + '</b>', esc_(x.kota || ''), x.e, x.p, x.b, '<b>' + x.poin + '</b>']; }), ['5%', '41%', '18%', '9%', '9%', '9%', '9%']); };
  const md = function (o) { return o.e + ' / ' + o.p + ' / ' + o.b; };
  let b = kurSampul_(X, '11', 'REKAPITULASI HASIL KEJUARAAN', 'Kepesertaan, sebaran wilayah, juara umum, pemecah rekor, dan perenang terbaik') + '<div class="pb"></div>';
  if (on('angka')) b += H('Ringkasan') + kurKpi_([['ATLET', A.atlet], ['PUTRA / PUTRI', (A.putra || 0) + ' / ' + (A.putri || 0), KC.aqua], ['SEKOLAH / KLUB', (A.nSekolah != null ? A.nSekolah : A.sekolah) + ' / ' + (A.nKlub || 0), KC.navy2], ['KAB/KOTA', A.kota || R.sebaran.length, '#5B6B7B']]) +
    kurKpi_([['NOMOR LOMBA', A.nomor], ['ENTRI', A.entri || 0, KC.aqua], ['MEDALI E/P/P', A.medali.e + '/' + A.medali.p + '/' + A.medali.b, KC.gold], ['REKOR BARU', A.rekor, '#B0703C']]);
  if (on('sebaran')) { const mx = Math.max.apply(null, [1].concat(R.sebaran.map(function (x) { return x.atlet; })));
    b += H('Sebaran Wilayah Sekolah (' + R.sebaran.length + ' kab/kota)') + kurT_(['No', 'Kabupaten/Kota', 'Sekolah', 'Atlet', 'Proporsi atlet'], R.sebaran.map(function (x, i) { return [i + 1, '<b>' + esc_(x.nama) + '</b>' + (x.prov && x.prov !== '-' ? '<br><span class="mut">' + esc_(x.prov) + '</span>' : ''), x.sekolah, '<b>' + x.atlet + '</b>', kurBar_(x.atlet, mx)]; }).concat([['', '<b>Total</b>', '<b>' + (A.nSekolah != null ? A.nSekolah : '') + '</b>', '<b>' + R.sebaran.reduce(function (t, x) { return t + x.atlet; }, 0) + '</b>', '<span class="mut">sekolah dihitung unik</span>']]), ['6%', '36%', '12%', '12%', '34%']); }
  if (on('kelompok')) b += H('Rekap Kelompok Pelajar Putra dan Putri') + kurT_(['Kelompok', 'Atlet putra', 'Atlet putri', 'Total', 'Entri pa/pi', 'Medali putra (E/P/P)', 'Medali putri (E/P/P)'], R.kelompok.map(function (x) { return ['<b>' + esc_(x.nama) + '</b>', x.putra.atlet, x.putri.atlet, '<b>' + (x.putra.atlet + x.putri.atlet) + '</b>', x.putra.entri + ' / ' + x.putri.entri, md(x.putra), md(x.putri)]; }).concat([['<b>Total</b>', '<b>' + R.kelompok.reduce(function (t, x) { return t + x.putra.atlet; }, 0) + '</b>', '<b>' + R.kelompok.reduce(function (t, x) { return t + x.putri.atlet; }, 0) + '</b>', '<b>' + R.kelompok.reduce(function (t, x) { return t + x.putra.atlet + x.putri.atlet; }, 0) + '</b>', R.kelompok.reduce(function (t, x) { return t + x.putra.entri + x.putri.entri; }, 0), '', '']]), ['22%', '11%', '11%', '10%', '12%', '17%', '17%']);
  if (on('sekolah')) b += H('Satuan Pendidikan dan Klub Peserta') + kurKpi_([['SEKOLAH', R.sekolahDaftar.length, KC.navy], ['KLUB', R.klubDaftar.length, KC.aqua], ['KAB/KOTA', R.sebaran.length, KC.gold]]) +
    kurT_(['No', 'Satuan pendidikan', 'Kab/Kota', 'Atlet'], R.sekolahDaftar.map(function (x, i) { return [i + 1, esc_(x.nama), esc_(x.kota || ''), x.n]; }), ['7%', '55%', '26%', '12%']) +
    (R.klubDaftar.length ? '<h3>Klub peserta</h3>' + kurT_(['No', 'Klub', 'Atlet'], R.klubDaftar.map(function (x, i) { return [i + 1, esc_(x.nama), x.n]; }), ['7%', '79%', '14%']) : '');
  if (on('umum')) b += H('Juara Umum Satuan Pendidikan') + (R.sekolah.length ? kt(R.sekolah) : '<p class="mut">Belum ada medali.</p>') + (R.klub.length ? H('Juara Umum Klub') + kt(R.klub) : '');
  if (on('rekor')) b += H('Pemecah Rekor Kejuaraan (' + R.rekor.length + ')') + kurT_(['Nomor', 'Kelompok', 'Pemecah rekor', 'Asal', 'Waktu baru', 'Rekor sebelumnya'], R.rekor.map(function (z) { return [esc_(z.nomor) + ' ' + G(z.g) + '<br><span class="mut">' + (z.kol === 'SCM' ? 'Kolam 25 m' : 'Kolam 50 m') + '</span>', esc_(jenLabel_(z.jk)), '<b>' + esc_(z.nama) + '</b>' + (z.kini ? '' : '<br><span class="mut">sudah dipecahkan lagi</span>'), esc_(z.kont || ''), '<b>' + esc_(z.waktu) + '</b>', z.sebelum ? esc_(z.sebelum.waktu) + '<br><span class="mut">' + esc_(z.sebelum.nama || '') + (z.sebelum.tahun ? ' • ' + esc_(z.sebelum.tahun) : '') + '</span>' : '<span class="mut">Rekor pertama</span>']; }), ['21%', '15%', '20%', '18%', '10%', '16%']);
  if (on('best')) b += H('Perenang Terbaik (Best Swimmer)') + kurT_(['Kelompok', 'Nama', 'Asal', 'Emas', 'Perak', 'Perunggu', 'Status'], R.best.map(function (z) { return [esc_(z.kel) + ' ' + G(z.g), '<b>' + esc_(z.nama) + '</b>', esc_(z.kont || ''), z.e, z.p, z.b, z.resmi ? 'Ditetapkan' : '<span class="mut">Calon teratas</span>']; }), ['22%', '22%', '22%', '7%', '7%', '8%', '12%']);
  if (on('perkel')) b += H('Juara Umum per Kelompok') + kurT_(['Kelompok', 'Juara I', 'Juara II', 'Juara III'], R.perKel.map(function (k) { const L = k.sekolah.length ? k.sekolah : k.klub; return [esc_(k.nama)].concat([0, 1, 2].map(function (i) { return L[i] ? '<b>' + esc_(L[i].nama) + '</b><br><span class="mut">' + L[i].e + '-' + L[i].p + '-' + L[i].b + ' • ' + L[i].poin + ' poin</span>' : '–'; })); }), ['19%', '27%', '27%', '27%']);
  if (on('umum') || on('perkel')) b += '<p class="mut" style="font-size:9.5px">Juara umum dihitung dari perolehan medali (emas ' + esc_(X.c.poin_emas) + ', perak ' + esc_(X.c.poin_perak) + ', perunggu ' + esc_(X.c.poin_perunggu) + ' poin) pada hasil yang disahkan Referee. Rekor kejuaraan dicatat terpisah untuk kolam 25 m dan 50 m.</p>';
  return kurPage_(X, b + kurTtd_(X));
}
// ── Sertifikat juara (satu halaman) ──
function kurSertHtml_(X, w) {
  const a = X.d.ajang, o = X.d.org, lg = kurLogos_(X), ttd = kurImg_(X, o.ttd_id, 300), cap = kurImg_(X, o.cap_id, 300), md = { EMAS: ['MEDALI EMAS', '#C9A227'], PERAK: ['MEDALI PERAK', '#8C9AA8'], PERUNGGU: ['MEDALI PERUNGGU', '#B0703C'] }[w.medal] || ['', KC.gold];
  return '<table style="width:100%;border:8px solid ' + KC.navy + '"><tr><td style="border:2px solid ' + KC.gold + ';padding:56px 36px 44px 36px;text-align:center">' +
    (lg.length ? '<div>' + lg.map(function (u) { return '<img src="' + u + '" height="58" style="margin:0 8px">'; }).join('') + '</div>' : '') +
    '<div style="font-size:11px;letter-spacing:3px;color:' + KC.mut + ';margin-top:30px">' + esc_(String(o.nama || '').toUpperCase()) + '</div>' +
    '<div style="font-size:40px;font-weight:bold;color:' + KC.navy + ';letter-spacing:2px;margin-top:18px">PIAGAM PENGHARGAAN</div>' +
    '<div style="font-size:11px;color:' + KC.mut + '">Nomor: ' + esc_(sertNo_(X, w)) + '</div>' +
    '<div style="font-size:13px;margin-top:44px">diberikan kepada</div><div style="font-size:32px;font-weight:bold;margin-top:10px;color:' + KC.ink + '">' + esc_(w.nama) + '</div>' +
    '<div style="width:60%;margin:6px auto;border-top:2px solid ' + KC.gold + '"></div><div style="font-size:12px">' + esc_([w.sk, w.kl].filter(Boolean).join(' / ')) + (w.kota ? ' — ' + esc_(w.kota) : '') + '</div>' +
    '<div style="font-size:13px;margin-top:36px">atas prestasinya sebagai</div><div style="font-size:34px;font-weight:bold;color:' + md[1] + ';margin-top:4px">JUARA ' + romawi_(w.rank) + '</div><div style="font-size:11px;font-weight:bold;color:' + md[1] + '">' + md[0] + '</div>' +
    '<div style="font-size:14px;margin-top:26px">Nomor <b>' + esc_(w.nomor) + '</b> dengan catatan waktu <b>' + esc_(w.waktu) + '</b></div>' +
    '<div style="font-size:13px;margin-top:14px;line-height:1.6">pada <b>' + kurAjang_(X) + '</b> tingkat ' + esc_(a.tingkat) + '<br>' + esc_(kurWaktu_(X)) + ' • ' + esc_(a.tempat) + '</div>' +
    '<table style="width:100%;margin-top:70px"><tr><td style="width:50%;text-align:left;font-size:9px;color:' + KC.mut + ';vertical-align:bottom">Daftar juara resmi:<br>' + esc_(String((X.d.publikasi[0] || {}).url || '').slice(0, 70)) + '</td><td style="text-align:center;font-size:11px">' + esc_(o.jabatan || 'Ketua') + '<table style="margin:2px auto"><tr>' + (cap ? '<td style="padding:0"><img src="' + cap + '" height="70"></td>' : '') + '<td style="padding:0;height:64px">' + (ttd ? '<img src="' + ttd + '" height="56">' : '<br><br><br>') + '</td></tr></table><b><u>' + esc_(o.pimpinan || '..............................') + '</u></b></td></tr></table>' +
    '</td></tr></table>';
}

// ============================================================
// SERTIFIKAT DIGITAL (v2.5.0)
// Lima jenis: JUARA (1–3 per nomor), PESERTA, BEST (best swimmer), UMUM (juara umum sekolah/klub), REKOR (pemecah rekor).
// Desain: templat gambar (JPG dari Canva) atau desain bawaan; PDF dibuat di browser. Setiap sertifikat punya kode
// verifikasi deterministik (HMAC dengan Script Property SERT_KUNCI) yang dicek publik di #/s/<kode>.
// Sertifikat buatan manual diunggah Super Admin ke TBL_DOKUMEN (jenis SERTIFIKAT).
// ============================================================
const SERT_JENIS = ['JUARA', 'PESERTA', 'BEST', 'UMUM', 'REKOR'];
const SERT_HURUF = { JUARA: 'J', PESERTA: 'P', BEST: 'B', UMUM: 'U', REKOR: 'R' };
const SERT_LABEL = { JUARA: 'Juara 1–3 per nomor', PESERTA: 'Peserta', BEST: 'Best Swimmer', UMUM: 'Juara Umum', REKOR: 'Pemecah Rekor' };
const SERT_FMT = { PESERTA: 'P.{NO}/KRP/{TAHUN}', BEST: 'BS.{NO}/KRP/{TAHUN}', UMUM: 'JU.{NO}/KRP/{TAHUN}', REKOR: 'RK.{NO}/KRP/{TAHUN}' };
const SERT_KAT = ['JUARA', 'PESERTA', 'BEST', 'UMUM', 'REKOR', 'LAINNYA'];
const SERT_B32 = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
function sertKey_(m) { return '_sert_' + m; }
function sertKunci_() { let k = prop_('SERT_KUNCI'); if (!k) { k = acak_(48); setProp_('SERT_KUNCI', k); } return k; }
function sertKode_(j, m, ref) { const h = Utilities.computeHmacSha256Signature(j + '|' + m + '|' + ref, sertKunci_()); let s = SERT_HURUF[j]; for (let i = 0; i < 9; i++) s += SERT_B32[(h[i] + 256) % 32]; return s; }
function sertRaw_(m) { try { return JSON.parse(cfg_()[sertKey_(m)] || '{}') || {}; } catch (e) { return {}; } }
function sertCfg_(m) {
  const r = sertRaw_(m), K = kurData_(m), o = { terbit: {}, fmt: {}, lay: {}, bg: {}, ttd: [], cap: '' };
  SERT_JENIS.forEach(function (j) { o.terbit[j] = r.terbit && r.terbit[j] ? 1 : 0; o.fmt[j] = j === 'JUARA' ? ((K.sert && K.sert.format) || '{EV}.{R}/KRP/{TAHUN}') : String((r.fmt && r.fmt[j]) || SERT_FMT[j]); o.lay[j] = r.lay && r.lay[j] && typeof r.lay[j] === 'object' ? r.lay[j] : null; o.bg[j] = r.bg && r.bg[j] ? String(r.bg[j]) : ''; });
  o.ttd = Array.isArray(r.ttd) ? r.ttd.slice(0, 2).map(function (t) { return { nama: String(t.nama || ''), jab: String(t.jab || ''), nip: String(t.nip || ''), img: String(t.img || '') }; }) : [{ nama: K.org.pimpinan || '', jab: [K.org.jabatan || 'Ketua', K.org.nama || ''].filter(Boolean).join(' '), nip: K.org.nip || '', img: K.org.ttd_id || '' }];
  o.cap = r.cap !== undefined ? String(r.cap || '') : (K.org.cap_id || '');
  return o;
}
function sertInfo_(m) {
  const K = kurData_(m), a = K.ajang, X = { d: K, c: cfg_(), musim: m };
  return { ajang: a.nama + (a.subjudul ? ' ' + a.subjudul : ''), tingkat: a.tingkat, cabang: a.cabang || 'Renang', tempat: a.tempat || '', tanggal: kurWaktu_(X), penyelenggara: K.org.nama || '', musim: m, kota: K.org.kota || '' };
}
// Daftar penerima dasar per musim & jenis (di-cache); nomor & kode ditambahkan saat dibaca.
function sertDasar_(m, j) {
  return cachedPub_(['hasil', 'atlet', 'master'], 'sd_' + j + '_' + m, 900, function () {
    const G = function (g) { return g === 'PUTRI' ? 'PUTRI' : 'PUTRA'; };
    if (j === 'JUARA') return kurStat_(m).win.map(function (w) { return { ref: w.eid + '|' + w.rank + '|' + nk_(w.nama), aid: w.aid || '', nama: w.nama, asal: [w.sk, w.kl].filter(Boolean).join(' / '), kota: w.kota || '', nomor: w.nomor, rank: w.rank, medal: w.medal, waktu: w.waktu, ev: w.no, g: w.g || '' }; });
    if (j === 'PESERTA') return kurPeserta_(m).map(function (p) { return { ref: nk_(p.nama) + '|' + nk_(p.sk || p.kl), aid: p.aid || '', nama: p.nama, asal: p.sk || p.kl || '', kota: p.kota || '', kel: p.kel, g: G(p.g), nomor: p.nomor.map(function (n) { return n.n; }).join(', ') }; });
    if (j === 'BEST') return bsGelar_(m).map(function (x) { return { ref: x.jk + '|' + x.g + '|' + nk_(x.nama), aid: x.aid || '', nama: x.nama, asal: x.kont || '', kel: jenLabel_(x.jk), g: G(x.g), e: x.e || 0, p: x.p || 0, b: x.b || 0, poin: x.poin || 0 }; });
    if (j === 'UMUM') { const k = klasemenRows_(arsipNormal_(m)), L = []; [['SEKOLAH', k.sekolah], ['KLUB', k.klub]].forEach(function (t) { t[1].slice(0, 3).forEach(function (x, i) { L.push({ ref: t[0] + '|' + (i + 1) + '|' + nk_(x.nama), aid: '', nama: x.nama, asal: x.kota || '', tipe: t[0], rank: i + 1, e: x.e, p: x.p, b: x.b, poin: x.poin }); }); }); return L; }
    if (j === 'REKOR') return rekorDipecah_(m).map(function (z) { return { ref: String(z.rid), aid: z.aid || '', nama: z.nama, asal: z.kont || '', nomor: z.nomor + ' ' + (z.g === 'PUTRI' ? 'Putri' : 'Putra') + ' — ' + jenLabel_(z.jk) + (z.kol === 'SCM' ? ' (kolam 25 m)' : ' (kolam 50 m)'), waktu: z.waktu, sebelum: z.sebelum ? z.sebelum.waktu : '', sbNama: z.sebelum ? z.sebelum.nama : '', sbTahun: z.sebelum ? String(z.sebelum.tahun || '') : '' }; });
    return [];
  });
}
function sertList_(m, j, C) {
  C = C || sertCfg_(m); const X = { d: kurData_(m), musim: m }, f = C.fmt[j], th = String(m).replace(/[^\w]/g, ''), K = sertKoreksiRaw_(m);
  return sertDasar_(m, j).map(function (r, i) { const o = Object.assign({}, r); o.kode = sertKode_(j, m, r.ref); o.no = j === 'JUARA' ? sertNo_(X, { no: r.ev, rank: r.rank }) : f.replace(/\{NO\}/g, ('000' + (i + 1)).slice(-Math.max(3, String(i + 1).length))).replace(/\{TAHUN\}/g, th).replace(/\{MUSIM\}/g, m); delete o.ref; return sertKoreksiPasang_(o, K); });
}
// ── Koreksi isian sertifikat (v2.6.1): perbaiki salah ketik nama/asal tanpa mengubah data atlet; kode QR tetap sama ──
// Disimpan per musim di _sertk_<musim>: { p: { 'a:<atlet_id>' | 'k:<kode>': { nama, ad: asal lama, as: asal baru, at, by } }, g: { '<asal lama ternormal>': 'asal baru' } }
function sertKoreksiKey_(m) { return '_sertk_' + m; }
function sertKoreksiRaw_(m) { try { const o = JSON.parse(cfg_()[sertKoreksiKey_(m)] || '{}') || {}; return { p: o.p && typeof o.p === 'object' ? o.p : {}, g: o.g && typeof o.g === 'object' ? o.g : {} }; } catch (e) { return { p: {}, g: {} }; } }
function sertGantiAsal_(asal, dari, ke) { // ganti asal utuh atau satu bagian "Sekolah / Klub"
  const a = String(asal || ''); if (!dari) return a; if (nk_(a) === nk_(dari)) return ke;
  return a.split(' / ').map(function (x) { return nk_(x) === nk_(dari) ? ke : x; }).filter(Boolean).join(' / ');
}
function sertKoreksiPasang_(o, K) {
  const n0 = o.nama, a0 = o.asal || ''; let a = a0, gm = false;
  Object.keys(K.g).forEach(function (k) { if (nk_(a0) === k || a0.split(' / ').some(function (x) { return nk_(x) === k; })) { a = sertGantiAsal_(a, k, K.g[k]); gm = true; } });
  const e = K.p['k:' + o.kode] || (o.aid ? K.p['a:' + o.aid] : null);
  if (e) { if (e.nama) o.nama = e.nama; if (e.ad !== undefined && e.as !== undefined) a = sertGantiAsal_(a, e.ad, e.as); }
  o.asal = a; if (o.nama !== n0 || o.asal !== a0) { o.asli = { nama: n0, asal: a0 }; o.kor = { p: !!e, g: gm }; } // kor: hanya untuk panel admin
  return o;
}
function hSertKoreksi_(me, d) {
  const m = musimAda_(d.musim || cfg_().musim), kode = String(d.kode || '').toUpperCase().replace(/[^0-9A-Z]/g, ''), j = SERT_JENIS.filter(function (x) { return SERT_HURUF[x] === kode.charAt(0); })[0];
  if (!j || kode.length !== 10) err_('Kode sertifikat tidak valid.');
  const r0 = sertDasar_(m, j).filter(function (r) { return sertKode_(j, m, r.ref) === kode; })[0]; if (!r0) err_('Sertifikat tidak ditemukan di event ini. Muat ulang halaman.');
  const K = sertKoreksiRaw_(m), key = r0.aid ? 'a:' + r0.aid : 'k:' + kode, t = function (v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); };
  const lama = sertKoreksiPasang_(Object.assign({}, r0, { kode: kode }), { p: {}, g: K.g }); // asal setelah koreksi massal, sebelum koreksi perorangan
  let pesan;
  if (d.hapus || d.hapusMassal) { // hapus: koreksi perorangan; hapusMassal: koreksi massal asal yang mengenai sertifikat ini (berlaku untuk semua penerima)
    if (d.hapus) { delete K.p[key]; delete K.p['k:' + kode]; }
    if (d.hapusMassal && r0.asal) Object.keys(K.g).forEach(function (k) { if (nk_(r0.asal) === k || String(r0.asal).split(' / ').some(function (x) { return nk_(x) === k; })) delete K.g[k]; });
    pesan = d.hapus ? 'Isian sertifikat dikembalikan ke data asli.' : 'Koreksi massal asal dibatalkan untuk semua sertifikat.';
  }
  else {
    const nama = t(d.nama), asal = t(d.asal);
    if (nama.length < 2 || nama.length > 120) err_('Nama di sertifikat wajib 2–120 karakter.'); if (asal.length > 160) err_('Asal sekolah/klub maksimal 160 karakter.');
    if (/[<>{}]/.test(nama + asal)) err_('Nama dan asal tidak boleh memuat tanda < > { }.');
    const e = {}; if (nama !== r0.nama) e.nama = nama;
    let ad = lama.asal || '', as = asal; const pa = ad.split(' / '), pb = as.split(' / ');
    if (pa.length > 1 && pa.length === pb.length) { const ch = pa.map(function (x, i) { return nk_(x) !== nk_(pb[i]) ? i : -1; }).filter(function (i) { return i >= 0; }); if (ch.length === 1) { ad = pa[ch[0]]; as = pb[ch[0]]; } } // hanya bagian sekolah atau klub yang berubah
    if (as !== ad) {
      if (d.semuaAsal && ad && ad.indexOf(' / ') < 0) { K.g[nk_(ad)] = as; Object.keys(K.g).forEach(function (k) { if (nk_(K.g[k]) === k) delete K.g[k]; }); } // berlaku untuk semua penerima dengan asal yang sama
      else { e.ad = ad; e.as = as; }
    }
    delete K.p['k:' + kode]; delete K.p[key];
    if (Object.keys(e).length) { e.at = nowIso_(); e.by = me.nama || ''; K.p[key] = e; }
    pesan = d.semuaAsal && as !== ad && ad.indexOf(' / ') < 0 ? 'Koreksi tersimpan. Asal "' + ad + '" diganti menjadi "' + as + '" di semua sertifikat event ini.' : 'Koreksi tersimpan.' + (r0.aid ? ' Berlaku untuk semua sertifikat atlet ini di event ini.' : '');
  }
  const js = JSON.stringify({ p: K.p, g: K.g }); if (js.length > 45000) err_('Koreksi sertifikat sudah terlalu banyak untuk event ini. Perbaiki data atlet langsung di Rekap & Data Event → Peserta.');
  const s = {}; s[sertKoreksiKey_(m)] = js; cfgSet_(me, s); bust_('sert');
  audit_(me, 'SERTIFIKAT_KOREKSI', 'Sertifikat', m + ' · ' + kode + ' · ' + (d.hapus ? 'kembalikan' : r0.nama + ' → ' + t(d.nama)));
  return ok_({ jumlah: Object.keys(K.p).length + Object.keys(K.g).length }, pesan);
}
function sertTerbit_(m, j, C) {
  C = C || sertCfg_(m); if (!C.terbit[j]) return false;
  const SM = sembunyi_(); if (m === SM.musim && ((SM.hasil && j !== 'PESERTA' && j !== 'UMUM') || (SM.klas && j === 'UMUM'))) return false;
  if (m !== SM.musim) { const e = pfSemua_().filter(function (x) { return x.musim === m; })[0]; if (e && !e.tampil) return false; }
  return true;
}
function sertMusim_() { return Object.keys(pfOtomatis_()); }
// ── Rute Super Admin ──
function hSertGet_(me, d) {
  const m = musimAda_(d.musim || cfg_().musim), C = sertCfg_(m), n = {};
  SERT_JENIS.forEach(function (j) { try { n[j] = sertDasar_(m, j).length; } catch (e) { n[j] = 0; } });
  const man = readT_('TBL_DOKUMEN').filter(function (x) { return x.jenis === 'SERTIFIKAT' && x.musim === m; }).reverse().map(sertManualOut_);
  const KR = sertKoreksiRaw_(m);
  return ok_({ musim: m, cfg: C, jumlah: n, info: sertInfo_(m), manual: man, label: SERT_LABEL, koreksi: Object.keys(KR.p).length + Object.keys(KR.g).length });
}
function hSertData_(me, d) { const m = musimAda_(d.musim || cfg_().musim), j = SERT_JENIS.indexOf(d.jenis) >= 0 ? d.jenis : err_('Jenis sertifikat tidak dikenal.'); return ok_({ musim: m, jenis: j, list: sertList_(m, j), info: sertInfo_(m) }); }
function hSertSimpan_(me, d) {
  const m = musimAda_(d.musim || cfg_().musim), lama = sertRaw_(m), x = d.cfg || {}, o = { terbit: {}, fmt: {}, lay: {}, bg: lama.bg || {}, ttd: [], cap: lama.cap !== undefined ? lama.cap : sertCfg_(m).cap };
  const t = function (v, n) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, n); };
  SERT_JENIS.forEach(function (j) {
    o.terbit[j] = x.terbit && x.terbit[j] ? 1 : 0;
    if (j !== 'JUARA') { const f = t((x.fmt || {})[j] || SERT_FMT[j], 60); if (f.indexOf('{NO}') < 0) err_('Format nomor sertifikat ' + SERT_LABEL[j] + ' wajib memuat {NO}.'); if (!/^[\w{}.\/ -]+$/.test(f)) err_('Format nomor ' + SERT_LABEL[j] + ' hanya boleh huruf, angka, titik, garis miring, dan tanda hubung.'); o.fmt[j] = f; }
    const L = (x.lay || {})[j]; if (L) { if (typeof L !== 'object') err_('Tata letak tidak valid.'); const js = JSON.stringify(L); if (js.length > 15000) err_('Tata letak ' + SERT_LABEL[j] + ' terlalu besar.'); o.lay[j] = JSON.parse(js); } else if (lama.lay && lama.lay[j]) o.lay[j] = lama.lay[j];
  });
  const T0 = sertCfg_(m).ttd; o.ttd = (Array.isArray(x.ttd) ? x.ttd : []).slice(0, 2).map(function (q, i) { const img = (T0[i] || {}).img || ''; return { nama: t(q.nama, 80), jab: t(q.jab, 120), nip: t(q.nip, 40), img: img }; });
  if (!o.ttd.length) o.ttd = [{ nama: '', jab: '', nip: '', img: (T0[0] || {}).img || '' }];
  if (x.fmt && x.fmt.JUARA !== undefined) { const f = t(x.fmt.JUARA, 60); if (f.indexOf('{EV}') < 0 || f.indexOf('{R}') < 0) err_('Format nomor sertifikat juara wajib memuat {EV} dan {R}.'); const K = kurBersih_(kurData_(m)); if (K.sert.format !== f) { K.sert.format = f; const q = {}; q[kurKey_(m)] = JSON.stringify(K); cfgSet_(me, q); } }
  const s = {}; s[sertKey_(m)] = JSON.stringify(o); cfgSet_(me, s); bust_('sert');
  audit_(me, 'SERTIFIKAT_ATUR', 'Sertifikat', m + ' · terbit: ' + SERT_JENIS.filter(function (j) { return o.terbit[j]; }).join(', '));
  return ok_({ cfg: sertCfg_(m) }, 'Pengaturan sertifikat tersimpan.');
}
function hSertImg_(me, d) { // t: bg (per jenis) | ttd1 | ttd2 | cap
  const m = musimAda_(d.musim || cfg_().musim), t = ['bg', 'ttd1', 'ttd2', 'cap'].indexOf(d.t) >= 0 ? d.t : err_('Jenis gambar tidak dikenal.'), r = sertRaw_(m), C = sertCfg_(m);
  if (t === 'bg' && SERT_JENIS.indexOf(d.jenis) < 0) err_('Pilih jenis sertifikat.');
  let id = '';
  if (!d.hapus) {
    const f = d.file || {}; if (t === 'bg' && f.mime !== 'image/jpeg') err_('Templat dikirim sebagai JPG (diubah otomatis di browser).'); if (String(f.mime || '').indexOf('image/') !== 0) err_('Unggah gambar PNG/JPG.');
    id = DriveApp.getFolderById(prop_('FOLDER_DOKUMEN')).createFile(cekFile_(f, t === 'bg' ? 'templat sertifikat' : 'gambar').setName('SERT_' + t.toUpperCase() + '_' + String(m).replace(/\W+/g, '') + '_' + Date.now())).getId();
  }
  let lama = '';
  if (t === 'bg') { r.bg = r.bg || {}; lama = r.bg[d.jenis] || ''; r.bg[d.jenis] = id; }
  else if (t === 'cap') { lama = C.cap; r.cap = id; }
  else { const i = t === 'ttd1' ? 0 : 1; r.ttd = C.ttd.slice(); while (r.ttd.length <= i) r.ttd.push({ nama: '', jab: '', nip: '', img: '' }); lama = r.ttd[i].img; r.ttd[i] = Object.assign({}, r.ttd[i], { img: id }); }
  const s = {}; s[sertKey_(m)] = JSON.stringify(r); cfgSet_(me, s); bust_('sert');
  if (lama && lama !== id && !sertIdDipakai_(lama)) { try { DriveApp.getFileById(lama).setTrashed(true); } catch (e) { } }
  audit_(me, 'SERTIFIKAT_GAMBAR', 'Sertifikat', m + ' · ' + t + (d.jenis ? ' ' + d.jenis : '') + (d.hapus ? ' dilepas' : ''));
  return ok_({ cfg: sertCfg_(m) }, d.hapus ? 'Gambar dilepas.' : 'Gambar tersimpan.');
}
function sertIdDipakai_(id) { // berkas yang juga dipakai kurasi/musim lain tidak dibuang
  const c = cfg_(); return Object.keys(c).some(function (k) { return (k.indexOf('_sert_') === 0 || k.indexOf('_kurasi_') === 0) && String(c[k]).indexOf(id) >= 0; });
}
function sertB64_(id, maxKB, mime) {
  if (!id) return ''; try { const f = DriveApp.getFileById(id); let b = f.getBlob(); if (maxKB && b.getBytes().length > maxKB * 1024) { try { b = f.getThumbnail(); } catch (e) { } } return 'data:' + (mime || b.getContentType() || 'image/png') + ';base64,' + Utilities.base64Encode(b.getBytes()); } catch (e) { return ''; }
}
function sertTpl_(m, j) {
  return cachedPub_(['sert', 'master'], 'stp_' + m + '_' + j, 3600, function () {
    const C = sertCfg_(m), bg = sertB64_(C.bg[j], 0, 'image/jpeg');
    return { musim: m, jenis: j, lay: C.lay[j], bg: bg, ttd: C.ttd.map(function (t) { return { nama: t.nama, jab: t.jab, nip: t.nip, img: sertB64_(t.img, 600) }; }), cap: sertB64_(C.cap, 600),
      logos: bg ? [] : logoList_().filter(function (x) { return x.acara === 1 || x.hasil === 1; }).slice(0, 4).map(function (x) { return sertB64_(x.id, 300); }).filter(Boolean), info: sertInfo_(m) };
  });
}
function hSertTpl_(me, d) { const m = musimAda_(d.musim || cfg_().musim), j = SERT_JENIS.indexOf(d.jenis) >= 0 ? d.jenis : err_('Jenis sertifikat tidak dikenal.'); return ok_(sertTpl_(m, j)); }
// ── Rute publik ──
function hPubSertTpl_(me, d) { const m = musimAda_(d.musim), j = SERT_JENIS.indexOf(d.jenis) >= 0 ? d.jenis : err_('Jenis sertifikat tidak dikenal.'); if (!sertTerbit_(m, j)) err_('Sertifikat ini belum diterbitkan panitia.'); return ok_(sertTpl_(m, j)); }
function sertPub_(m, j, r, info) { const o = Object.assign({ jenis: j, musim: m, event: info.ajang, tgl: info.tanggal }, r); delete o.asli; delete o.kor; return o; }
function sertManualOut_(x) { return { id: x.dok_id, musim: x.musim, judul: x.judul || x.nama_file, kategori: x.kategori || 'LAINNYA', nama: x.penerima, asal: x.asal, aid: x.atlet_id || '', publik: x.is_publik === 1, at: x.created_at, file: x.nama_file }; }
function sertCari_(cocok, cocokManual, maks) {
  const out = [], info = {};
  sertMusim_().forEach(function (m) { let C; try { C = sertCfg_(m); } catch (e) { return; }
    SERT_JENIS.forEach(function (j) { if (!sertTerbit_(m, j, C)) return; sertList_(m, j, C).forEach(function (r) { if (cocok(r)) out.push(sertPub_(m, j, r, info[m] || (info[m] = sertInfo_(m)))); }); }); });
  const man = readT_('TBL_DOKUMEN').filter(function (x) { return x.jenis === 'SERTIFIKAT' && x.is_publik === 1 && cocokManual(x); }).reverse().map(sertManualOut_);
  return { list: out.slice(0, maks), lebih: out.length > maks, manual: man.slice(0, maks) };
}
function hPubSertCari_(me, d) {
  const aid = String(d.aid || ''), q = nk_(d.q || ''); if (!aid && q.replace(/[^a-z]/g, '').length < 3) err_('Ketik minimal 3 huruf nama peserta.');
  return ok_(cachedPub_(['sert', 'hasil', 'atlet', 'master'], 'sc_' + (aid ? 'a' + aid : 'q' + q).slice(0, 60), 300, function () {
    return sertCari_(function (r) { return aid ? r.aid === aid : nk_(r.nama).indexOf(q) >= 0 || (r.asli && nk_(r.asli.nama).indexOf(q) >= 0); }, function (x) { return aid ? x.atlet_id === aid : nk_(x.penerima).indexOf(q) >= 0; }, 80);
  }));
}
function hPubSertCek_(me, d) {
  const kode = String(d.kode || '').toUpperCase().replace(/[^0-9A-Z]/g, ''), j = SERT_JENIS.filter(function (x) { return SERT_HURUF[x] === kode.charAt(0); })[0];
  if (!j || kode.length !== 10) err_('Format kode sertifikat tidak valid.');
  return ok_(cached_(['hasil', 'atlet', 'master', 'sert'], 'sv_' + kode, 3600, function () {
    const ms = sertMusim_();
    for (let i = 0; i < ms.length; i++) { const L = sertList_(ms[i], j), r = L.filter(function (x) { return x.kode === kode; })[0]; if (r) { const inf = sertInfo_(ms[i]); return { valid: true, jenis: j, label: SERT_LABEL[j], musim: ms[i], info: inf, rec: { nama: r.nama, asal: r.asal, no: r.no, kode: r.kode, nomor: r.nomor || '', rank: r.rank || 0, medal: r.medal || '', waktu: r.waktu || '', kel: r.kel || '', g: r.g || '', tipe: r.tipe || '' } }; } }
    return { valid: false, kode: kode };
  }));
}
function hPubSertFile_(me, d) {
  const x = readT_('TBL_DOKUMEN').filter(function (r) { return r.dok_id === String(d.id || '') && r.jenis === 'SERTIFIKAT' && r.is_publik === 1; })[0]; if (!x) err_('Sertifikat tidak tersedia.');
  const b = DriveApp.getFileById(x.file_id).getBlob(); return ok_({ name: x.nama_file, mime: b.getContentType() || 'application/pdf', b64: Utilities.base64Encode(b.getBytes()) });
}
function hMSert_(me) { // akun sekolah/klub: sertifikat atlet sendiri yang sudah diterbitkan
  const ids = {}; readT_('TBL_ATLET').forEach(function (a) { if (a.kontingen_id === me.id) ids[a.atlet_id] = 1; });
  return ok_(sertCari_(function (r) { return !!ids[r.aid]; }, function (x) { return !!ids[x.atlet_id]; }, 400));
}
// ── Sertifikat manual (unggahan Super Admin) ──
function hSertUnggah_(me, d) {
  const m = musimAda_(d.musim || cfg_().musim), t = function (v, n) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, n); };
  let aid = t(d.aid, 40), nama = t(d.penerima, 90), asal = t(d.asal, 120); const judul = t(d.judul, 120), kat = SERT_KAT.indexOf(d.kategori) >= 0 ? d.kategori : 'LAINNYA';
  if (aid) { const a = readT_('TBL_ATLET').filter(function (x) { return x.atlet_id === aid; })[0]; if (!a) err_('Atlet tidak ditemukan.'); nama = nama || a.nama_lengkap; asal = asal || a.sekolah_nama || a.klub_nama || ''; }
  if (nama.length < 3) err_('Nama penerima wajib diisi (minimal 3 huruf).'); if (judul.length < 3) err_('Judul sertifikat wajib diisi.');
  const blob = cekFile_(d.file, 'sertifikat'), f = DriveApp.getFolderById(prop_('FOLDER_DOKUMEN')).createFile(blob.setName('SERTIFIKAT_' + nama.replace(/[^\w]+/g, '_').slice(0, 40) + '_' + Date.now() + (/pdf/.test(blob.getContentType()) ? '.pdf' : /png/.test(blob.getContentType()) ? '.png' : '.jpg')));
  const rec = { dok_id: uid_('SF'), musim: m, jenis: 'SERTIFIKAT', nama_file: f.getName(), file_id: f.getId(), dibuat_oleh: me.nama, created_at: nowIso_(), is_publik: d.publik === false ? 0 : 1, atlet_id: aid, penerima: nama, asal: asal, judul: judul, kategori: kat };
  ensureHdr_('TBL_DOKUMEN'); appendT_('TBL_DOKUMEN', [rec]);
  const back = readT_('TBL_DOKUMEN', true).filter(function (x) { return x.dok_id === rec.dok_id; })[0];
  if (!back || back.penerima !== nama) { if (back) rewriteT_('TBL_DOKUMEN', readT_('TBL_DOKUMEN', true).filter(function (x) { return x.dok_id !== rec.dok_id; })); try { f.setTrashed(true); } catch (e) { } err_('Kolom sertifikat belum ada di database. Jalankan ulang SETUP_SUPABASE.sql versi 2.5.0 di Supabase (SQL Editor), lalu coba lagi.'); }
  bust_('sert'); audit_(me, 'SERTIFIKAT_UNGGAH', 'Sertifikat', m + ' · ' + nama + ' · ' + judul);
  return ok_(sertManualOut_(back), 'Sertifikat diunggah' + (rec.is_publik ? ' dan dapat diunduh di portal.' : '.'));
}
function hSertManual_(me, d) { const m = String(d.musim || ''); return ok_(readT_('TBL_DOKUMEN').filter(function (x) { return x.jenis === 'SERTIFIKAT' && (!m || x.musim === m); }).reverse().map(sertManualOut_)); }
function hSertManualUbah_(me, d) {
  const all = readT_('TBL_DOKUMEN', true), x = all.filter(function (r) { return r.dok_id === String(d.id || '') && r.jenis === 'SERTIFIKAT'; })[0]; if (!x) err_('Sertifikat tidak ditemukan.');
  if (d.hapus) { rewriteT_('TBL_DOKUMEN', all.filter(function (r) { return r.dok_id !== x.dok_id; })); try { DriveApp.getFileById(x.file_id).setTrashed(true); } catch (e) { } bust_('sert'); audit_(me, 'SERTIFIKAT_HAPUS', 'Sertifikat', x.penerima + ' · ' + x.judul); return ok_({}, 'Sertifikat dihapus.'); }
  x.is_publik = d.publik ? 1 : 0; saveRows_('TBL_DOKUMEN', [x]); bust_('sert'); audit_(me, 'SERTIFIKAT_PUBLIK', 'Sertifikat', x.penerima + ' → ' + (x.is_publik ? 'publik' : 'disembunyikan'));
  return ok_(sertManualOut_(x), x.is_publik ? 'Sertifikat ditampilkan di portal.' : 'Sertifikat disembunyikan dari portal.');
}
