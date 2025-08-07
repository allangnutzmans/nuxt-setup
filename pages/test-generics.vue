<script setup lang="ts">
import { ref } from 'vue'

// Página de teste para demonstrar os generics funcionando no Nuxt

// Definindo alguns tipos de exemplo
interface User {
    id: number
    name: string
    email: string
    role: 'admin' | 'user'
}

interface Product {
    id: string
    title: string
    price: number
    category: string
}

interface Task {
    id: number
    description: string
    completed: boolean
    priority: 'low' | 'medium' | 'high'
}

// Estados reativos
const users = ref<User[]>([
    { id: 1, name: 'João Silva', email: 'joao@email.com', role: 'admin' },
    { id: 2, name: 'Maria Santos', email: 'maria@email.com', role: 'user' },
    { id: 3, name: 'Pedro Oliveira', email: 'pedro@email.com', role: 'user' }
])

const products = ref<Product[]>([
    { id: 'prod-1', title: 'Notebook', price: 2500, category: 'Eletrônicos' },
    { id: 'prod-2', title: 'Mouse', price: 50, category: 'Periféricos' },
    { id: 'prod-3', title: 'Teclado', price: 150, category: 'Periféricos' }
])

const tasks = ref<Task[]>([
    { id: 1, description: 'Implementar generics', completed: true, priority: 'high' },
    { id: 2, description: 'Testar componentes', completed: false, priority: 'medium' },
    { id: 3, description: 'Documentar código', completed: false, priority: 'low' }
])

// Estados de seleção
const selectedUser = ref<User>()
const selectedProduct = ref<Product>()
const selectedTask = ref<Task>()

// Handlers para as listas
const onUserSelect = (user: User) => {
    selectedUser.value = user
    console.log('Usuário selecionado:', user)
}

const onUserDelete = (user: User) => {
    const index = users.value.findIndex(u => u.id === user.id)
    if (index > -1) {
        users.value.splice(index, 1)
    }
}

const onProductSelect = (product: Product) => {
    selectedProduct.value = product
    console.log('Produto selecionado:', product)
}

const onProductDelete = (product: Product) => {
    const index = products.value.findIndex(p => p.id === product.id)
    if (index > -1) {
        products.value.splice(index, 1)
    }
}

const onTaskSelect = (task: Task) => {
    selectedTask.value = task
    console.log('Tarefa selecionada:', task)
}

const onTaskDelete = (task: Task) => {
    const index = tasks.value.findIndex(t => t.id === task.id)
    if (index > -1) {
        tasks.value.splice(index, 1)
    }
}

const toggleTaskCompleted = (task: Task) => {
    task.completed = !task.completed
}

// Meta da página
useHead({
    title: 'Teste de Generics - Vue 3.3+ no Nuxt'
})
</script>

<template>
    <div class="container">
        <header class="page-header">
            <h1>🚀 Teste de Generics Vue 3.3+ no Nuxt</h1>
            <p>Este exemplo demonstra o uso da sintaxe <code>generic="T"</code> em componentes Vue.</p>
        </header>

        <div class="demo-section">
            <h2>📋 Demo: Auto-imports e refs funcionando</h2>
            <p>Total de usuários: {{ users.length }}</p>
            <p>Total de produtos: {{ products.length }}</p>
            <p>Total de tarefas: {{ tasks.length }}</p>

            <div v-if="selectedUser">
                Usuário selecionado: {{ selectedUser.name }}
            </div>
        </div>

        <div class="info-panel">
            <h3>💡 Como funciona</h3>
            <ul>
                <li><strong>Type Safety:</strong> Cada lista é tipada com seu respectivo tipo (User, Product, Task)</li>
                <li><strong>Reutilização:</strong> O mesmo componente GenericList funciona para qualquer tipo</li>
                <li><strong>IntelliSense:</strong> O VS Code fornece autocompletar baseado no tipo genérico</li>
                <li><strong>Slots Tipados:</strong> Os slots recebem o tipo correto do item</li>
            </ul>
        </div>
    </div>
</template>

<style scoped>
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 24px;
    font-family: system-ui, -apple-system, sans-serif;
}

.page-header {
    text-align: center;
    margin-bottom: 48px;
}

.page-header h1 {
    color: #2c3e50;
    margin-bottom: 16px;
}

.page-header p {
    color: #666;
    font-size: 18px;
}

.page-header code {
    background: #f1f1f1;
    padding: 2px 6px;
    border-radius: 4px;
    font-family: 'Courier New', monospace;
}

.demo-section {
    margin-bottom: 32px;
}

.demo-section h2 {
    color: #34495e;
    margin-bottom: 16px;
}

/* Estilos específicos para cada tipo de item */
.user-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
}

.user-info {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.email {
    color: #666;
    font-size: 14px;
}

.role-badge {
    padding: 4px 8px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: bold;
    text-transform: uppercase;
}

.role-badge.admin {
    background: #ff5722;
    color: white;
}

.role-badge.user {
    background: #2196f3;
    color: white;
}

.product-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
}

.product-info {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.category {
    color: #666;
    font-size: 14px;
}

.price {
    font-weight: bold;
    color: #4caf50;
    font-size: 16px;
}

.task-item {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
}

.task-info {
    display: flex;
    flex-direction: column;
    gap: 4px;
    flex: 1;
}

.task-info .completed {
    text-decoration: line-through;
    color: #999;
}

.priority-badge {
    padding: 2px 6px;
    border-radius: 8px;
    font-size: 11px;
    font-weight: bold;
    text-transform: uppercase;
}

.priority-badge.low {
    background: #e8f5e8;
    color: #4caf50;
}

.priority-badge.medium {
    background: #fff3e0;
    color: #ff9800;
}

.priority-badge.high {
    background: #ffebee;
    color: #f44336;
}

.info-panel {
    background: #f8f9fa;
    border-radius: 8px;
    padding: 24px;
    margin-top: 48px;
}

.info-panel h3 {
    color: #2c3e50;
    margin-bottom: 16px;
}

.info-panel ul {
    list-style: none;
    padding: 0;
}

.info-panel li {
    margin-bottom: 8px;
    padding-left: 20px;
    position: relative;
}

.info-panel li::before {
    content: "▸";
    position: absolute;
    left: 0;
    color: #007bff;
}
</style>
