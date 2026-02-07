document.addEventListener('DOMContentLoaded', () => {
    const memoInput = document.getElementById('memoInput');
    const addBtn = document.getElementById('addBtn');
    const memoList = document.getElementById('memoList');

    // Load memos from local storage
    let memos = JSON.parse(localStorage.getItem('memos')) || [];

    // Function to render memos
    function renderMemos() {
        memoList.innerHTML = '';
        memos.forEach((memo, index) => {
            const memoItem = document.createElement('div');
            memoItem.className = 'memo-item';
            
            const content = document.createElement('div');
            content.className = 'memo-content';
            content.textContent = memo;

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = '✕';
            deleteBtn.onclick = () => deleteMemo(index);

            memoItem.appendChild(content);
            memoItem.appendChild(deleteBtn);
            memoList.prepend(memoItem); // Add new memos to the top
        });
    }

    // Function to add a memo
    function addMemo() {
        const text = memoInput.value.trim();
        if (text) {
            memos.push(text);
            saveMemos();
            renderMemos();
            memoInput.value = '';
            memoInput.focus();
        }
    }

    // Function to delete a memo
    function deleteMemo(index) {
        memos.splice(index, 1);
        saveMemos();
        renderMemos();
    }

    // Function to save to local storage
    function saveMemos() {
        localStorage.setItem('memos', JSON.stringify(memos));
    }

    // Event listeners
    addBtn.addEventListener('click', addMemo);
    
    memoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            addMemo();
        }
    });

    // Initial render
    renderMemos();
});
