// Example: Delegated click listener on contentArea
contentArea.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action="view-details"]');
  if (btn) {
    const recordId = btn.dataset.id;
    const record = state.data.sampleRecords.find(r => r.id === recordId);
    if (record) {
      alert(`Record: ${record.id}\nOwner: ${record.owner_name}\nNIC: ${record.nic}\nAddress: ${record.address}`);
    }
  }
});