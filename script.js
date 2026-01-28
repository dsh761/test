document.addEventListener('DOMContentLoaded', () => {
    // Navigation Logic
    const onboardingScreen = document.getElementById('onboarding-screen');
    const dashboardScreen = document.getElementById('dashboard-screen');
    const getStartedBtn = document.getElementById('get-started-btn');
    const logInBtn = document.querySelector('.btn-outline');

    function showDashboard() {
        onboardingScreen.classList.remove('active');
        dashboardScreen.classList.add('active');
    }

    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', showDashboard);
    }

    if (logInBtn) {
        logInBtn.addEventListener('click', showDashboard);
    }

    // Task Data
    let tasks = [
        { id: 1, title: 'Design System Update', time: '9:30 AM', tag: 'WORK', completed: false },
        { id: 2, title: 'Gym Session - Leg Day', time: '5:00 PM', tag: 'HEALTH', completed: false },
        { id: 3, title: 'Morning Standup', time: 'Completed at 9:05 AM', tag: 'WORK', completed: true },
        { id: 4, title: 'Pay Utility Bills', time: 'Completed at 8:45 AM', tag: 'PERSONAL', completed: true }
    ];

    const ongoingList = document.getElementById('ongoing-tasks');
    const completedList = document.getElementById('completed-tasks');
    const progressBar = document.querySelector('.progress-bar');
    const progressText = document.querySelector('.progress-text');
    const progressPercentage = document.querySelector('.progress-percentage');

    function renderTasks() {
        ongoingList.innerHTML = '';
        completedList.innerHTML = '';

        let completedCount = 0;

        tasks.forEach(task => {
            const taskItem = document.createElement('div');
            taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
            taskItem.dataset.id = task.id;

            const checkboxClass = task.completed ? 'task-checkbox checked' : 'task-checkbox';
            const checkboxIcon = task.completed ? '<i class="fas fa-check"></i>' : '';

            // Generate tag HTML only if tag exists and not completed (mockup shows no tags for completed, but logic can vary)
            // Mockup shows no tags for completed tasks in the "Completed" section.
            const tagHtml = (!task.completed && task.tag)
                ? `<span class="dot-separator">•</span><span class="task-tag tag-${task.tag.toLowerCase()}">${task.tag}</span>`
                : '';

            const menuHtml = !task.completed ? `<button class="task-menu"><i class="fas fa-ellipsis-v"></i></button>` : `<div class="status-indicator"></div>`;

            taskItem.innerHTML = `
                <div class="${checkboxClass}">
                    ${checkboxIcon}
                </div>
                <div class="task-content">
                    <div class="task-title">${task.title}</div>
                    <div class="task-meta">
                        <span>${task.time}</span>
                        ${tagHtml}
                    </div>
                </div>
                ${menuHtml}
            `;

            if (task.completed) {
                completedList.appendChild(taskItem);
                completedCount++;
            } else {
                ongoingList.appendChild(taskItem);
            }
        });

        updateProgress(completedCount, tasks.length);
        attachEventListeners();
    }

    function updateProgress(completed, total) {
        const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
        progressBar.style.width = `${percentage}%`;
        progressText.textContent = `${completed} of ${total} tasks completed`;
        progressPercentage.textContent = `${percentage}%`;
    }

    function attachEventListeners() {
        const checkboxes = document.querySelectorAll('.task-checkbox');
        checkboxes.forEach(box => {
            box.addEventListener('click', (e) => {
                const taskItem = e.target.closest('.task-item');
                const id = parseInt(taskItem.dataset.id);
                toggleTask(id);
            });
        });
    }

    function toggleTask(id) {
        const task = tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            // Update time text slightly for realism
            if (task.completed) {
                const now = new Date();
                const hours = now.getHours() % 12 || 12;
                const minutes = now.getMinutes().toString().padStart(2, '0');
                const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
                task.time = `Completed at ${hours}:${minutes} ${ampm}`;
            } else {
                // Revert to original time (simplified for now, just generic time)
                task.time = '9:00 AM'; // In a real app we'd store the original due time
            }
            renderTasks();
        }
    }

    // Initial Render
    renderTasks();
});
