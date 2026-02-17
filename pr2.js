const expenseTracker = {
    // Массив для хранения расходов
    expenses: [],
    
    // Счётчик для генерации уникальных id (начинаем с 1)
    _nextId: 1,

    // Вспомогательный метод для проверки корректности ввода
    _validateInput(title, amount, category) {
        if (!title || typeof title !== 'string' || title.trim() === '') {
            console.error('Ошибка: название расхода не может быть пустым.');
            return false;
        }
        if (typeof amount !== 'number' || isNaN(amount) || amount <= 0) {
            console.error('Ошибка: сумма должна быть положительным числом.');
            return false;
        }
        if (!category || typeof category !== 'string' || category.trim() === '') {
            console.error('Ошибка: категория не может быть пустой.');
            return false;
        }
        return true;
    },

    // 1. Добавление расхода
    addExpense(title, amount, category) {
        if (!this._validateInput(title, amount, category)) return null;

        const expense = {
            id: this._nextId++,
            title: title.trim(),
            amount: amount,
            category: category.trim()
        };
        this.expenses.push(expense);
        console.log(`Расход "${title}" на сумму ${amount} руб. добавлен в категорию "${category}".`);
        return expense;
    },

    // 2. Вывод всех расходов
    printAllExpenses() {
        if (this.expenses.length === 0) {
            console.log('Список расходов пуст.');
            return;
        }
        console.log('=== Все расходы ===');
        // Используем console.table для наглядного вывода
        console.table(this.expenses);
        // Дополнительно выведем общую сумму
        console.log(`Общая сумма расходов: ${this.getTotalAmount()} руб.`);
    },

    // 3. Подсчёт общего баланса (сумма всех расходов)
    getTotalAmount() {
        const total = this.expenses.reduce((sum, exp) => sum + exp.amount, 0);
        console.log(`Общая сумма расходов: ${total} руб.`);
        return total;
    },

    // 4. Фильтрация по категории + подсчёт по категории
    getExpensesByCategory(category) {
        if (!category || typeof category !== 'string') {
            console.error('Ошибка: укажите категорию для фильтрации.');
            return [];
        }
        const filtered = this.expenses.filter(exp => exp.category.toLowerCase() === category.toLowerCase());
        if (filtered.length === 0) {
            console.log(`Расходы в категории "${category}" не найдены.`);
            return [];
        }
        const total = filtered.reduce((sum, exp) => sum + exp.amount, 0);
        console.log(`Найдено расходов в категории "${category}": ${filtered.length}, общая сумма: ${total} руб.`);
        console.table(filtered);
        return filtered;
    },

    // 5. Поиск расхода по названию (первое совпадение, регистронезависимо)
    findExpenseByTitle(searchString) {
        if (!searchString || typeof searchString !== 'string') {
            console.error('Ошибка: строка поиска не может быть пустой.');
            return null;
        }
        const found = this.expenses.find(exp =>
            exp.title.toLowerCase().includes(searchString.toLowerCase())
        );
        if (found) {
            console.log('Найден расход:', found);
            // Дополнительная строка (по желанию можно что-то добавить к объекту)
            console.log('Вы можете модифицировать найденный объект или использовать его для дальнейших действий.');
        } else {
            console.log(`Расход с названием, содержащим "${searchString}", не найден.`);
        }
        return found;
    },

    // Доп. функционал: удаление расхода по id
    deleteExpenseById(id) {
        if (typeof id !== 'number' || id <= 0) {
            console.error('Ошибка: id должен быть положительным числом.');
            return false;
        }
        const index = this.expenses.findIndex(exp => exp.id === id);
        if (index === -1) {
            console.log(`Расход с id = ${id} не найден.`);
            return false;
        }
        const removed = this.expenses.splice(index, 1)[0];
        console.log(`Расход "${removed.title}" (id: ${id}) удалён.`);
        return true;
    },

    // Доп. функционал: статистика по категориям (сумма и количество)
    printCategoryStatistics() {
        if (this.expenses.length === 0) {
            console.log('Нет расходов для анализа.');
            return;
        }
        const stats = {};
        this.expenses.forEach(exp => {
            if (!stats[exp.category]) {
                stats[exp.category] = { count: 0, total: 0 };
            }
            stats[exp.category].count++;
            stats[exp.category].total += exp.amount;
        });

        console.log('=== Статистика по категориям ===');
        for (const [cat, data] of Object.entries(stats)) {
            console.log(`${cat}: ${data.count} расход(ов) на сумму ${data.total} руб.`);
        }
    }
};

// Добавим несколько тестовых расходов
expenseTracker.addExpense('Кофе', 150, 'Еда');
expenseTracker.addExpense('Обед', 450, 'Еда');
expenseTracker.addExpense('Такси', 300, 'Транспорт');
expenseTracker.addExpense('Книги', 700, 'Образование');
expenseTracker.addExpense('Метро', 50, 'Транспорт');

// Выведем все расходы
expenseTracker.printAllExpenses();

// Подсчёт общей суммы (дублируется в printAllExpenses, но для демонстрации)
expenseTracker.getTotalAmount();

// Фильтрация по категории "Еда"
expenseTracker.getExpensesByCategory('Еда');

// Поиск по названию "кофе"
expenseTracker.findExpenseByTitle('кофе');

// Удаление расхода по id (например, id = 3)
expenseTracker.deleteExpenseById(3);

// Статистика по категориям после удаления
expenseTracker.printCategoryStatistics();

// Проверка некорректного ввода
expenseTracker.addExpense('', 500, 'Разное');            // ошибка
expenseTracker.addExpense('Покупка', -100, 'Разное');    // ошибка
expenseTracker.addExpense('Покупка', 500, '');           // ошибка

console.log('Все методы доступны через объект expenseTracker. Можете вызывать их из консоли.');