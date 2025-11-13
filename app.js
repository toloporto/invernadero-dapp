// Configuración de la aplicación
class InvernaderoApp {
    constructor() {
        this.web3 = null;
        this.contract = null;
        this.userAddress = null;
        this.contractAddress = '0xd9145CCE52D386f254917e481eB44e9943F39138';
        this.contractABI = [
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "registroId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "cultivo",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "mensaje",
				"type": "string"
			}
		],
		"name": "AlertaGenerada",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "responsable",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "fecha",
				"type": "uint256"
			}
		],
		"name": "RegistroCreado",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_lechuga",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_espinacas",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_repollo",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_observaciones",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_fotoHash",
				"type": "string"
			}
		],
		"name": "crearRegistro",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "obtenerEstadisticas",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "total",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "lechugaOptimos",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "espinacasOptimos",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "repolloOptimos",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "alertasActivas",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_id",
				"type": "uint256"
			}
		],
		"name": "obtenerRegistroPorId",
		"outputs": [
			{
				"components": [
					{
						"internalType": "uint256",
						"name": "id",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "fecha",
						"type": "uint256"
					},
					{
						"internalType": "address",
						"name": "responsable",
						"type": "address"
					},
					{
						"internalType": "string",
						"name": "lechuga_estado",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "espinacas_estado",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "repollo_estado",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "observaciones",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "foto_ipfs_hash",
						"type": "string"
					},
					{
						"internalType": "bool",
						"name": "alerta_activa",
						"type": "bool"
					}
				],
				"internalType": "struct InvernaderoBlockchain.Registro",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "obtenerRegistros",
		"outputs": [
			{
				"components": [
					{
						"internalType": "uint256",
						"name": "id",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "fecha",
						"type": "uint256"
					},
					{
						"internalType": "address",
						"name": "responsable",
						"type": "address"
					},
					{
						"internalType": "string",
						"name": "lechuga_estado",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "espinacas_estado",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "repollo_estado",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "observaciones",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "foto_ipfs_hash",
						"type": "string"
					},
					{
						"internalType": "bool",
						"name": "alerta_activa",
						"type": "bool"
					}
				],
				"internalType": "struct InvernaderoBlockchain.Registro[]",
				"name": "",
				"type": "tuple[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "registros",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "fecha",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "responsable",
				"type": "address"
			},
			{
				"internalType": "string",
				"name": "lechuga_estado",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "espinacas_estado",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "repollo_estado",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "observaciones",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "foto_ipfs_hash",
				"type": "string"
			},
			{
				"internalType": "bool",
				"name": "alerta_activa",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "resetContrato",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "totalRegistros",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];
        
        this.init();
    }

    // Inicializar la aplicación
    async init() {
        console.log('🌱 Inicializando Invernadero Blockchain App...');
        console.log('📝 Contrato:', this.contractAddress);
        
        this.setupEventListeners();
        
        // Intentar conectar automáticamente si hay proveedor Web3
        if (typeof window.ethereum !== 'undefined') {
            await this.connectWeb3();
        } else {
            this.showMessage('⚠️ Instala MetaMask para usar esta dApp', 'warning');
        }
    }

    // Configurar event listeners
    setupEventListeners() {
        document.getElementById('connectWallet').addEventListener('click', () => this.connectWeb3());
        document.getElementById('formRegistro').addEventListener('submit', (e) => this.crearRegistro(e));
        
        console.log('✅ Event listeners configurados');
    }

    // Conectar con Web3
    async connectWeb3() {
        try {
            // Solicitar conexión de cuenta
            await window.ethereum.request({ method: 'eth_requestAccounts' });
            
            // Crear instancia de Web3
            this.web3 = new Web3(window.ethereum);
            
            // Obtener cuenta conectada
            const accounts = await this.web3.eth.getAccounts();
            this.userAddress = accounts[0];
            
            // Cargar contrato
            await this.loadContract();
            
            // Actualizar UI
            this.updateWalletStatus(true);
            this.showMessage('✅ Wallet conectada correctamente', 'success');
            
            // Cargar datos iniciales
            await this.loadDashboardData();
            await this.loadRegistros();
            
        } catch (error) {
            console.error('Error conectando wallet:', error);
            this.showMessage('❌ Error conectando wallet: ' + error.message, 'error');
        }
    }

    // Cargar contrato
    async loadContract() {
        try {
            this.contract = new this.web3.eth.Contract(this.contractABI, this.contractAddress);
            console.log('✅ Contrato cargado:', this.contract);
            
        } catch (error) {
            console.error('Error cargando contrato:', error);
            this.showMessage('❌ Error cargando contrato', 'error');
        }
    }

    // Crear nuevo registro
    async crearRegistro(event) {
        event.preventDefault();
        
        // ✅ Modo simulación si no hay contrato
        if (!this.contract) {
            console.log('🔧 Modo simulación - creando registro local');
            // Continuar en modo simulación sin wallet
        }

        this.showLoading(true);

        try {
            // Obtener datos del formulario
            const datos = {
                lechuga: document.getElementById('lechugaEstado').value,
                espinacas: document.getElementById('espinacasEstado').value,
                repollo: document.getElementById('repolloEstado').value,
                observaciones: document.getElementById('observaciones').value || '',
                fotoHash: "" // Por ahora vacío
            };

            console.log('📝 Creando registro:', datos);

            if (this.contract && this.userAddress) {
                // ✅ MODO REAL - Blockchain
                const tx = await this.contract.methods.crearRegistro(
                    datos.lechuga,
                    datos.espinacas,
                    datos.repollo,
                    datos.observaciones,
                    datos.fotoHash
                ).send({ from: this.userAddress });
                
                console.log('✅ Transacción confirmada:', tx.transactionHash);
                this.showMessage('✅ Registro guardado en blockchain! TX: ' + tx.transactionHash.substring(0, 10) + '...', 'success');
            } else {
                // ✅ MODO SIMULACIÓN - Local
                await this.simularTransaccion(datos);
                this.showMessage('✅ Registro creado exitosamente (modo simulación)', 'success');
            }
            
            // Limpiar formulario
            document.getElementById('formRegistro').reset();
            
            // Recargar datos
            await this.loadDashboardData();
            await this.loadRegistros();
            
        } catch (error) {
            console.error('Error creando registro:', error);
            this.showMessage('❌ Error creando registro: ' + error.message, 'error');
        } finally {
            this.showLoading(false);
        }
    }

    // Simular transacción (para pruebas sin contrato real)
    async simularTransaccion(datos) {
        return new Promise((resolve) => {
            setTimeout(() => {
                this.agregarRegistroLocal(datos);
                resolve();
            }, 2000);
        });
    }

    // Agregar registro local (simulación)
    agregarRegistroLocal(datos) {
        const registros = this.obtenerRegistrosLocales();
        const nuevoRegistro = {
            id: registros.length,
            fecha: new Date().toLocaleString(),
            responsable: this.userAddress ? this.userAddress.substring(0, 8) + '...' : 'Usuario',
            lechuga_estado: datos.lechuga,
            espinacas_estado: datos.espinacas,
            repollo_estado: datos.repollo,
            observaciones: datos.observaciones,
            alerta_activa: datos.lechuga === 'Seco' || datos.espinacas === 'Seco' || datos.repollo === 'Seco'
        };
        
        registros.unshift(nuevoRegistro);
        localStorage.setItem('invernadero_registros', JSON.stringify(registros));
    }

    // Obtener registros locales (simulación)
    obtenerRegistrosLocales() {
        const registros = localStorage.getItem('invernadero_registros');
        return registros ? JSON.parse(registros) : [];
    }

    // Cargar datos del dashboard
    async loadDashboardData() {
        try {
            if (this.contract) {
                // ✅ MODO REAL - Blockchain
                const stats = await this.contract.methods.obtenerEstadisticas().call();
                const total = await this.contract.methods.totalRegistros().call();

                document.getElementById('totalRegistros').textContent = total;
                document.getElementById('cultivosOptimos').textContent = stats.lechugaOptimos;
                document.getElementById('alertasActivas').textContent = stats.alertasActivas;
            } else {
                // ✅ MODO SIMULACIÓN - Local
                const registros = this.obtenerRegistrosLocales();
                const total = registros.length;
                const lechugaOptimos = registros.filter(r => r.lechuga_estado === 'Optimo').length;
                const alertasActivas = registros.filter(r => r.alerta_activa).length;

                document.getElementById('totalRegistros').textContent = total;
                document.getElementById('cultivosOptimos').textContent = lechugaOptimos;
                document.getElementById('alertasActivas').textContent = alertasActivas;
            }
        } catch (error) {
            console.error('Error cargando dashboard:', error);
            // Fallback a simulación
            const registros = this.obtenerRegistrosLocales();
            document.getElementById('totalRegistros').textContent = registros.length;
        }
    }

    // Cargar lista de registros
    async loadRegistros() {
        try {
            let registros = [];

            if (this.contract) {
                // ✅ MODO REAL - Blockchain
                registros = await this.contract.methods.obtenerRegistros().call();
                // Convertir datos de blockchain
                registros = registros.map(reg => ({
                    id: reg.id.toString(),
                    fecha: new Date(reg.fecha * 1000).toLocaleString(),
                    responsable: reg.responsable,
                    lechuga_estado: reg.lechuga_estado,
                    espinacas_estado: reg.espinacas_estado,
                    repollo_estado: reg.repollo_estado,
                    observaciones: reg.observaciones,
                    alerta_activa: reg.alerta_activa
                }));
            } else {
                // ✅ MODO SIMULACIÓN - Local
                registros = this.obtenerRegistrosLocales();
            }
            
            this.renderRegistros(registros);
            
        } catch (error) {
            console.error('Error cargando registros:', error);
            // Fallback a simulación
            const registros = this.obtenerRegistrosLocales();
            this.renderRegistros(registros);
        }
    }

    // Renderizar registros en la UI
    renderRegistros(registros) {
        const container = document.getElementById('listaRegistros');
        
        if (registros.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3>📝 No hay registros aún</h3>
                    <p>Crea tu primer registro usando el formulario arriba</p>
                </div>
            `;
            return;
        }

        container.innerHTML = registros.map(registro => `
            <div class="registro-item ${registro.alerta_activa ? 'alerta' : ''}">
                <div class="registro-header">
                    <div class="registro-fecha">${registro.fecha}</div>
                    ${registro.alerta_activa ? '<div class="registro-alerta">🚨 ALERTA</div>' : ''}
                </div>
                <div class="registro-responsable">Por: ${registro.responsable}</div>
                <div class="registro-estados">
                    <span class="estado-badge ${registro.lechuga_estado.toLowerCase()}">
                        🥬 Lechuga: ${registro.lechuga_estado}
                    </span>
                    <span class="estado-badge ${registro.espinacas_estado.toLowerCase()}">
                        🥬 Espinacas: ${registro.espinacas_estado}
                    </span>
                    <span class="estado-badge ${registro.repollo_estado.toLowerCase()}">
                        🥬 Repollo: ${registro.repollo_estado}
                    </span>
                </div>
                ${registro.observaciones ? `
                    <div class="registro-observaciones">
                        📝 ${registro.observaciones}
                    </div>
                ` : ''}
            </div>
        `).join('');
    }

    // Actualizar estado de la wallet en UI
    updateWalletStatus(connected) {
        const statusElement = document.getElementById('walletStatus');
        const connectButton = document.getElementById('connectWallet');
        
        if (connected) {
            statusElement.textContent = '🟢 Conectado';
            statusElement.className = 'connected';
            connectButton.textContent = 'Wallet Conectada';
            connectButton.disabled = true;
        } else {
            statusElement.textContent = '🔴 Desconectado';
            statusElement.className = '';
            connectButton.textContent = 'Conectar Wallet';
            connectButton.disabled = false;
        }
    }

    // Mostrar/Ocultar loading
    showLoading(show) {
        const overlay = document.getElementById('loadingOverlay');
        overlay.classList.toggle('hidden', !show);
    }

    // Mostrar mensaje al usuario
    showMessage(message, type = 'info') {
        const messageDiv = document.createElement('div');
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 8px;
            color: white;
            font-weight: bold;
            z-index: 1001;
            max-width: 300px;
            animation: slideIn 0.3s ease;
        `;
        
        const colors = {
            success: '#51cf66',
            error: '#ff6b6b',
            warning: '#ffa94d',
            info: '#4ecdc4'
        };
        
        messageDiv.style.background = colors[type] || colors.info;
        messageDiv.textContent = message;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.parentNode.removeChild(messageDiv);
                }
            }, 300);
        }, 4000);
    }
}

// Estilos CSS para animaciones de mensajes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Inicializar la aplicación cuando se cargue el DOM
document.addEventListener('DOMContentLoaded', () => {
    window.invernaderoApp = new InvernaderoApp();
});

console.log('🚀 Invernadero Blockchain App cargada - Contrato: 0xd9145CCE52D386f254917e481eB44e9943F39138');