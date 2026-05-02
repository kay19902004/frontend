/**
 * 全局 WebSocket 管理器
 * 在整个应用生命周期内保持单一的 WebSocket 连接
 * 所有页面通过这个管理器通信，避免页面切换时连接丢失
 */

class WebSocketManager {
    constructor() {
        this.ws = null;
        this.host = null;
        this.port = null;
        this.isConnecting = false;
        this.messageHandlers = new Set(); // 存储多个消息处理器
        this.statusHandlers = new Set(); // 存储多个状态处理器
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
        this.reconnectDelay = 2000; // 毫秒
        this.isManuallyDisconnected = false;
        
        // 从 localStorage 恢复配置
        this.restoreConfig();
    }

    /**
     * 从 localStorage 恢复保存的配置
     */
    restoreConfig() {
        this.host = localStorage.getItem('websocket_host');
        this.port = localStorage.getItem('websocket_port') || 8765;
    }

    /**
     * 保存配置到 localStorage
     */
    saveConfig() {
        if (this.host) {
            localStorage.setItem('websocket_host', this.host);
            localStorage.setItem('websocket_port', this.port);
        }
    }

    /**
     * 连接到 WebSocket 服务器
     * @param {string} host - 服务器地址
     * @param {number} port - 端口号
     * @returns {Promise} 连接是否成功
     */
    connect(host, port) {
        return new Promise((resolve, reject) => {
            // 如果已在连接中，直接返回现有连接
            if (this.isConnecting || (this.ws && this.ws.readyState === WebSocket.OPEN)) {
                resolve(this.ws);
                return;
            }

            // 更新配置
            if (host) this.host = host;
            if (port) this.port = port;

            // 验证参数
            if (!this.host) {
                reject(new Error('缺少服务器地址'));
                return;
            }

            this.isConnecting = true;
            this.isManuallyDisconnected = false;
            this.reconnectAttempts = 0;

            try {
                const wsUrl = `ws://${this.host}:${this.port}`;
                console.log(`[WebSocket] 正在连接到 ${wsUrl}`);

                this.ws = new WebSocket(wsUrl);

                this.ws.onopen = () => {
                    console.log('[WebSocket] 连接成功');
                    this.isConnecting = false;
                    this.reconnectAttempts = 0;
                    this.saveConfig();
                    this.notifyStatusChange('connected');
                    resolve(this.ws);
                };

                this.ws.onmessage = (event) => {
                    try {
                        const data = JSON.parse(event.data);
                        this.notifyMessageHandlers(data);
                    } catch (e) {
                        console.log('[WebSocket] 收到非JSON消息:', event.data);
                        this.notifyMessageHandlers({ raw: event.data });
                    }
                };

                this.ws.onclose = () => {
                    console.log('[WebSocket] 连接已关闭');
                    this.isConnecting = false;
                    this.notifyStatusChange('disconnected');

                    // 如果不是手动断开，尝试自动重连
                    if (!this.isManuallyDisconnected && this.reconnectAttempts < this.maxReconnectAttempts) {
                        this.scheduleReconnect();
                    }
                };

                this.ws.onerror = (error) => {
                    console.error('[WebSocket] 连接错误:', error);
                    this.isConnecting = false;
                    this.notifyStatusChange('error', error.message);
                    reject(error);
                };

            } catch (e) {
                console.error('[WebSocket] 连接异常:', e);
                this.isConnecting = false;
                reject(e);
            }
        });
    }

    /**
     * 断开连接
     */
    disconnect() {
        console.log('[WebSocket] 手动断开连接');
        this.isManuallyDisconnected = true;
        this.reconnectAttempts = this.maxReconnectAttempts; // 防止自动重连
        if (this.ws) {
            this.ws.close();
            this.ws = null;
        }
    }

    /**
     * 自动重连
     */
    scheduleReconnect() {
        this.reconnectAttempts++;
        const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1); // 指数退避
        console.log(`[WebSocket] 准备重连... (第 ${this.reconnectAttempts} 次，延迟 ${delay}ms)`);
        
        setTimeout(() => {
            if (this.isManuallyDisconnected) return;
            this.connect(this.host, this.port).catch(err => {
                console.error('[WebSocket] 重连失败:', err);
            });
        }, delay);
    }

    /**
     * 发送消息
     * @param {object} data - 要发送的数据
     */
    send(data) {
        if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
            console.error('[WebSocket] 连接未打开，无法发送消息');
            throw new Error('WebSocket 连接未建立');
        }

        try {
            const message = typeof data === 'string' ? data : JSON.stringify(data);
            this.ws.send(message);
            console.log('[WebSocket] 消息已发送:', message);
        } catch (e) {
            console.error('[WebSocket] 发送消息失败:', e);
            throw e;
        }
    }

    /**
     * 注册消息处理器
     * @param {function} handler - 处理函数
     */
    onMessage(handler) {
        this.messageHandlers.add(handler);
        // 返回取消注册函数
        return () => this.messageHandlers.delete(handler);
    }

    /**
     * 注册状态变化处理器
     * @param {function} handler - 处理函数
     */
    onStatusChange(handler) {
        this.statusHandlers.add(handler);
        // 返回取消注册函数
        return () => this.statusHandlers.delete(handler);
    }

    /**
     * 通知所有消息处理器
     */
    notifyMessageHandlers(data) {
        this.messageHandlers.forEach(handler => {
            try {
                handler(data);
            } catch (e) {
                console.error('[WebSocket] 消息处理器错误:', e);
            }
        });
    }

    /**
     * 通知所有状态处理器
     */
    notifyStatusChange(status, message = '') {
        this.statusHandlers.forEach(handler => {
            try {
                handler({ status, message });
            } catch (e) {
                console.error('[WebSocket] 状态处理器错误:', e);
            }
        });
    }

    /**
     * 获取连接状态
     */
    isConnected() {
        return this.ws && this.ws.readyState === WebSocket.OPEN;
    }

    /**
     * 获取当前配置
     */
    getConfig() {
        return { host: this.host, port: this.port };
    }
}

// 创建全局单例
window.wsManager = new WebSocketManager();

console.log('[WebSocket] 管理器初始化完成');
