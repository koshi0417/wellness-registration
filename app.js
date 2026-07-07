/* ============================================
   VitalConnect Registration
   Application Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  bindPhotoUpload();
  bindPlanSelection();
  bindFormSubmit();
});

// ===== Photo Upload =====
function bindPhotoUpload() {
  const upload = document.getElementById('photo-upload');
  const input = document.getElementById('photo-input');
  const preview = document.getElementById('photo-preview');

  upload.addEventListener('click', () => input.click());

  upload.addEventListener('dragover', (e) => {
    e.preventDefault();
    upload.style.borderColor = '#1a9a7a';
    upload.style.background = '#e6f5f0';
  });

  upload.addEventListener('dragleave', () => {
    upload.style.borderColor = '';
    upload.style.background = '';
  });

  upload.addEventListener('drop', (e) => {
    e.preventDefault();
    upload.style.borderColor = '';
    upload.style.background = '';
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) handlePhoto(file);
  });

  input.addEventListener('change', () => {
    const file = input.files[0];
    if (file) handlePhoto(file);
  });

  function handlePhoto(file) {
    if (file.size > 5 * 1024 * 1024) {
      showToast('⚠️ ファイルサイズは5MB以下にしてください');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      preview.innerHTML = `<img src="${e.target.result}" alt="プレビュー"><span class="photo-text">クリックして変更</span>`;
    };
    reader.readAsDataURL(file);
  }
}

// ===== Plan Selection =====
function bindPlanSelection() {
  const entryRadios = document.querySelectorAll('input[name="entry-fee"]');
  const planRadios = document.querySelectorAll('input[name="plan"]');

  function updateSummary() {
    const entry = document.querySelector('input[name="entry-fee"]:checked').value;
    const plan = document.querySelector('input[name="plan"]:checked').value;

    const entryPrice = entry === 'pair' ? 1800000 : 2000000;
    const planPrice = plan === 'annual' ? 1200000 : 120000;
    const planLabel = plan === 'annual' ? '年間 ¥1,200,000' : '月額 ¥120,000';
    const total = entryPrice + planPrice;

    document.getElementById('summary-entry').textContent = `¥${entryPrice.toLocaleString()}`;
    document.getElementById('summary-plan').textContent = planLabel;
    document.getElementById('summary-total').textContent = `¥${total.toLocaleString()}`;
  }

  entryRadios.forEach(r => r.addEventListener('change', updateSummary));
  planRadios.forEach(r => r.addEventListener('change', updateSummary));
}

// ===== Form Submit =====
function bindFormSubmit() {
  const form = document.getElementById('registration-form');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate required fields
    const requiredFields = [
      { id: 'last-name', label: '姓' },
      { id: 'first-name', label: '名' },
      { id: 'last-name-kana', label: 'セイ' },
      { id: 'first-name-kana', label: 'メイ' },
      { id: 'dob', label: '生年月日' },
      { id: 'gender', label: '性別' },
      { id: 'postal-code', label: '郵便番号' },
      { id: 'address', label: '住所' },
      { id: 'phone', label: '電話番号' },
      { id: 'ec-name', label: '緊急連絡先 氏名' },
      { id: 'ec-relation', label: '緊急連絡先 ご関係' },
      { id: 'ec-phone', label: '緊急連絡先 電話番号' }
    ];

    // Clear previous errors
    document.querySelectorAll('.form-input.error').forEach(el => el.classList.remove('error'));

    let firstError = null;
    for (const field of requiredFields) {
      const el = document.getElementById(field.id);
      if (!el.value.trim()) {
        el.classList.add('error');
        if (!firstError) firstError = el;
      }
    }

    if (firstError) {
      firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      showToast('⚠️ 必須項目を入力してください');
      return;
    }

    // Check agreements
    const agreeTerms = document.getElementById('agree-terms').checked;
    const agreePrivacy = document.getElementById('agree-privacy').checked;

    if (!agreeTerms || !agreePrivacy) {
      showToast('⚠️ 利用規約と個人情報の取扱いへの同意が必要です');
      document.querySelector('.agreement-checks').scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Show loading
    const btn = document.getElementById('submit-btn');
    btn.disabled = true;
    btn.textContent = '送信中...';

    // Simulate submission
    setTimeout(() => {
      // Generate receipt number
      const receiptNo = `VC-2028-${String(Math.floor(Math.random() * 99999)).padStart(5, '0')}`;
      document.getElementById('modal-receipt-no').textContent = receiptNo;

      // Date
      const now = new Date();
      document.getElementById('modal-date').textContent =
        `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;

      // Show modal
      document.getElementById('modal-overlay').classList.remove('hidden');

      btn.disabled = false;
      btn.textContent = '入会申請を送信する';
    }, 1500);
  });
}

// ===== Toast =====
function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  toast.style.cssText = `
    position: fixed; top: 80px; left: 50%; transform: translateX(-50%);
    background: #2d3142; color: white; padding: 12px 24px;
    border-radius: 99px; font-size: 0.9rem; font-weight: 500;
    box-shadow: 0 8px 32px rgba(0,0,0,0.15); z-index: 300;
    animation: toastIn 0.3s ease; font-family: inherit;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// Toast animation
const style = document.createElement('style');
style.textContent = `@keyframes toastIn { from{transform:translateX(-50%) translateY(-10px);opacity:0} to{transform:translateX(-50%) translateY(0);opacity:1} }`;
document.head.appendChild(style);
