class DrawingGame {
    constructor() {
        this.canvas = document.getElementById('drawingCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.isDrawing = false;
        this.currentColor = '#FF0000';
        this.currentSize = 5;
        this.currentTool = 'brush';
        this.currentTemplate = null;
        
        this.templates = {
            flower: this.drawFlowerTemplate.bind(this),
            'cartoon-cat': this.drawCatTemplate.bind(this),
            'cartoon-butterfly': this.drawButterflyTemplate.bind(this),
            heart: this.drawHeartTemplate.bind(this)
        };
        
        this.initializeEventListeners();
    }
    
    initializeEventListeners() {
        // Template selection
        document.querySelectorAll('.template-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const template = e.currentTarget.dataset.template;
                this.selectTemplate(template);
            });
        });
        
        // Color selection
        document.querySelectorAll('.color-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.selectColor(e.target.dataset.color);
                this.updateColorUI(e.target);
            });
        });
        
        // Custom color
        document.getElementById('customColor').addEventListener('change', (e) => {
            this.selectColor(e.target.value);
            this.updateColorUI(null);
        });
        
        // Brush size
        document.querySelectorAll('.brush-size').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.selectBrushSize(parseInt(e.target.dataset.size));
                this.updateBrushSizeUI(e.target);
            });
        });
        
        // Tools
        document.querySelectorAll('.tool-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.selectTool(e.target.dataset.tool);
                this.updateToolUI(e.target);
            });
        });
        
        // Canvas drawing events
        this.canvas.addEventListener('mousedown', this.startDrawing.bind(this));
        this.canvas.addEventListener('mousemove', this.draw.bind(this));
        this.canvas.addEventListener('mouseup', this.stopDrawing.bind(this));
        this.canvas.addEventListener('mouseout', this.stopDrawing.bind(this));
        
        // Touch events for mobile
        this.canvas.addEventListener('touchstart', this.handleTouch.bind(this));
        this.canvas.addEventListener('touchmove', this.handleTouch.bind(this));
        this.canvas.addEventListener('touchend', this.stopDrawing.bind(this));
        
        // Action buttons
        document.getElementById('clearBtn').addEventListener('click', this.clearCanvas.bind(this));
        document.getElementById('saveBtn').addEventListener('click', this.saveDrawing.bind(this));
        document.getElementById('backBtn').addEventListener('click', this.backToTemplates.bind(this));
    }
    
    selectTemplate(templateName) {
        this.currentTemplate = templateName;
        document.querySelector('.templates-section').style.display = 'none';
        document.querySelector('.drawing-section').style.display = 'flex';
        
        this.clearCanvas();
        this.templates[templateName]();
    }
    
    drawFlowerTemplate() {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 2;
        
        // Center circle
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, 40, 0, Math.PI * 2);
        this.ctx.stroke();
        
        // Petals
        const petalCount = 8;
        const petalRadius = 35;
        const distance = 70;
        
        for (let i = 0; i < petalCount; i++) {
            const angle = (i * Math.PI * 2) / petalCount;
            const x = centerX + Math.cos(angle) * distance;
            const y = centerY + Math.sin(angle) * distance;
            
            this.ctx.beginPath();
            this.ctx.arc(x, y, petalRadius, 0, Math.PI * 2);
            this.ctx.stroke();
        }
        
        // Stem
        this.ctx.beginPath();
        this.ctx.moveTo(centerX, centerY + 80);
        this.ctx.lineTo(centerX, this.canvas.height - 50);
        this.ctx.stroke();
        
        // Leaves
        this.ctx.beginPath();
        this.ctx.ellipse(centerX - 30, centerY + 150, 25, 15, -Math.PI/4, 0, Math.PI * 2);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.ellipse(centerX + 30, centerY + 180, 25, 15, Math.PI/4, 0, Math.PI * 2);
        this.ctx.stroke();
    }
    
    drawCatTemplate() {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 2;
        
        // Head
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, 60, 0, Math.PI * 2);
        this.ctx.stroke();
        
        // Ears
        this.ctx.beginPath();
        this.ctx.moveTo(centerX - 50, centerY - 40);
        this.ctx.lineTo(centerX - 70, centerY - 80);
        this.ctx.lineTo(centerX - 30, centerY - 60);
        this.ctx.closePath();
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.moveTo(centerX + 50, centerY - 40);
        this.ctx.lineTo(centerX + 70, centerY - 80);
        this.ctx.lineTo(centerX + 30, centerY - 60);
        this.ctx.closePath();
        this.ctx.stroke();
        
        // Eyes
        this.ctx.beginPath();
        this.ctx.arc(centerX - 20, centerY - 10, 8, 0, Math.PI * 2);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.arc(centerX + 20, centerY - 10, 8, 0, Math.PI * 2);
        this.ctx.stroke();
        
        // Nose
        this.ctx.beginPath();
        this.ctx.moveTo(centerX, centerY + 10);
        this.ctx.lineTo(centerX - 8, centerY + 20);
        this.ctx.lineTo(centerX + 8, centerY + 20);
        this.ctx.closePath();
        this.ctx.stroke();
        
        // Mouth
        this.ctx.beginPath();
        this.ctx.moveTo(centerX, centerY + 20);
        this.ctx.lineTo(centerX, centerY + 30);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.moveTo(centerX, centerY + 30);
        this.ctx.quadraticCurveTo(centerX - 20, centerY + 40, centerX - 30, centerY + 30);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.moveTo(centerX, centerY + 30);
        this.ctx.quadraticCurveTo(centerX + 20, centerY + 40, centerX + 30, centerY + 30);
        this.ctx.stroke();
        
        // Whiskers
        this.ctx.beginPath();
        this.ctx.moveTo(centerX - 60, centerY);
        this.ctx.lineTo(centerX - 30, centerY + 5);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.moveTo(centerX - 60, centerY + 15);
        this.ctx.lineTo(centerX - 30, centerY + 10);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.moveTo(centerX + 60, centerY);
        this.ctx.lineTo(centerX + 30, centerY + 5);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.moveTo(centerX + 60, centerY + 15);
        this.ctx.lineTo(centerX + 30, centerY + 10);
        this.ctx.stroke();
        
        // Body
        this.ctx.beginPath();
        this.ctx.ellipse(centerX, centerY + 120, 50, 70, 0, 0, Math.PI * 2);
        this.ctx.stroke();
        
        // Tail
        this.ctx.beginPath();
        this.ctx.moveTo(centerX + 50, centerY + 150);
        this.ctx.quadraticCurveTo(centerX + 100, centerY + 140, centerX + 90, centerY + 100);
        this.ctx.stroke();
    }
    
    drawButterflyTemplate() {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 2;
        
        // Body
        this.ctx.beginPath();
        this.ctx.ellipse(centerX, centerY, 8, 40, 0, 0, Math.PI * 2);
        this.ctx.stroke();
        
        // Upper wings
        this.ctx.beginPath();
        this.ctx.ellipse(centerX - 40, centerY - 20, 35, 25, -Math.PI/6, 0, Math.PI * 2);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.ellipse(centerX + 40, centerY - 20, 35, 25, Math.PI/6, 0, Math.PI * 2);
        this.ctx.stroke();
        
        // Lower wings
        this.ctx.beginPath();
        this.ctx.ellipse(centerX - 30, centerY + 20, 25, 20, Math.PI/6, 0, Math.PI * 2);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.ellipse(centerX + 30, centerY + 20, 25, 20, -Math.PI/6, 0, Math.PI * 2);
        this.ctx.stroke();
        
        // Antennae
        this.ctx.beginPath();
        this.ctx.moveTo(centerX - 3, centerY - 35);
        this.ctx.quadraticCurveTo(centerX - 10, centerY - 50, centerX - 8, centerY - 60);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.moveTo(centerX + 3, centerY - 35);
        this.ctx.quadraticCurveTo(centerX + 10, centerY - 50, centerX + 8, centerY - 60);
        this.ctx.stroke();
        
        // Wing patterns
        this.ctx.beginPath();
        this.ctx.arc(centerX - 40, centerY - 20, 8, 0, Math.PI * 2);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.arc(centerX + 40, centerY - 20, 8, 0, Math.PI * 2);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.arc(centerX - 30, centerY + 20, 5, 0, Math.PI * 2);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.arc(centerX + 30, centerY + 20, 5, 0, Math.PI * 2);
        this.ctx.stroke();
    }
    
    drawHeartTemplate() {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const size = 80;
        
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 2;
        
        this.ctx.beginPath();
        this.ctx.moveTo(centerX, centerY + size/2);
        
        // Left side of heart
        this.ctx.bezierCurveTo(
            centerX - size/2, centerY - size/4,
            centerX - size, centerY + size/6,
            centerX - size/2, centerY + size/2
        );
        
        // Right side of heart
        this.ctx.bezierCurveTo(
            centerX + size, centerY + size/6,
            centerX + size/2, centerY - size/4,
            centerX, centerY + size/2
        );
        
        this.ctx.stroke();
        
        // Add decorative dots
        this.ctx.beginPath();
        this.ctx.arc(centerX - 20, centerY - 10, 3, 0, Math.PI * 2);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.arc(centerX + 20, centerY - 10, 3, 0, Math.PI * 2);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY + 20, 3, 0, Math.PI * 2);
        this.ctx.stroke();
    }
    
    selectColor(color) {
        this.currentColor = color;
        if (this.currentTool === 'eraser') {
            this.currentTool = 'brush';
            this.updateToolUI(document.querySelector('[data-tool="brush"]'));
        }
    }
    
    selectBrushSize(size) {
        this.currentSize = size;
    }
    
    selectTool(tool) {
        this.currentTool = tool;
        if (tool === 'eraser') {
            this.canvas.style.cursor = 'grab';
        } else if (tool === 'fill') {
            this.canvas.style.cursor = 'cell';
        } else {
            this.canvas.style.cursor = 'crosshair';
        }
    }
    
    updateColorUI(selectedBtn) {
        document.querySelectorAll('.color-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        if (selectedBtn) {
            selectedBtn.classList.add('active');
        }
    }
    
    updateBrushSizeUI(selectedBtn) {
        document.querySelectorAll('.brush-size').forEach(btn => {
            btn.classList.remove('active');
        });
        selectedBtn.classList.add('active');
    }
    
    updateToolUI(selectedBtn) {
        document.querySelectorAll('.tool-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        selectedBtn.classList.add('active');
    }
    
    startDrawing(e) {
        if (this.currentTool === 'fill') {
            this.fillArea(e);
            return;
        }
        
        this.isDrawing = true;
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        this.ctx.beginPath();
        this.ctx.moveTo(x, y);
    }
    
    draw(e) {
        if (!this.isDrawing) return;
        
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        this.ctx.lineWidth = this.currentSize;
        this.ctx.lineCap = 'round';
        
        if (this.currentTool === 'eraser') {
            this.ctx.globalCompositeOperation = 'destination-out';
        } else {
            this.ctx.globalCompositeOperation = 'source-over';
            this.ctx.strokeStyle = this.currentColor;
        }
        
        this.ctx.lineTo(x, y);
        this.ctx.stroke();
        this.ctx.beginPath();
        this.ctx.moveTo(x, y);
    }
    
    stopDrawing() {
        this.isDrawing = false;
        this.ctx.beginPath();
    }
    
    handleTouch(e) {
        e.preventDefault();
        const touch = e.touches[0];
        const mouseEvent = new MouseEvent(e.type === 'touchstart' ? 'mousedown' : 
                                         e.type === 'touchmove' ? 'mousemove' : 'mouseup', {
            clientX: touch.clientX,
            clientY: touch.clientY
        });
        this.canvas.dispatchEvent(mouseEvent);
    }
    
    fillArea(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = Math.floor(e.clientX - rect.left);
        const y = Math.floor(e.clientY - rect.top);
        
        const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
        const targetColor = this.getPixelColor(imageData, x, y);
        const fillColor = this.hexToRgb(this.currentColor);
        
        if (this.colorsMatch(targetColor, fillColor)) return;
        
        this.floodFill(imageData, x, y, targetColor, fillColor);
        this.ctx.putImageData(imageData, 0, 0);
    }
    
    getPixelColor(imageData, x, y) {
        const index = (y * imageData.width + x) * 4;
        return {
            r: imageData.data[index],
            g: imageData.data[index + 1],
            b: imageData.data[index + 2],
            a: imageData.data[index + 3]
        };
    }
    
    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16),
            a: 255
        } : null;
    }
    
    colorsMatch(color1, color2) {
        return color1.r === color2.r && color1.g === color2.g && 
               color1.b === color2.b && color1.a === color2.a;
    }
    
    floodFill(imageData, startX, startY, targetColor, fillColor) {
        const stack = [[startX, startY]];
        const width = imageData.width;
        const height = imageData.height;
        const data = imageData.data;
        
        while (stack.length > 0) {
            const [x, y] = stack.pop();
            
            if (x < 0 || x >= width || y < 0 || y >= height) continue;
            
            const index = (y * width + x) * 4;
            const currentColor = {
                r: data[index],
                g: data[index + 1],
                b: data[index + 2],
                a: data[index + 3]
            };
            
            if (!this.colorsMatch(currentColor, targetColor)) continue;
            
            data[index] = fillColor.r;
            data[index + 1] = fillColor.g;
            data[index + 2] = fillColor.b;
            data[index + 3] = fillColor.a;
            
            stack.push([x + 1, y]);
            stack.push([x - 1, y]);
            stack.push([x, y + 1]);
            stack.push([x, y - 1]);
        }
    }
    
    clearCanvas() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        if (this.currentTemplate) {
            this.templates[this.currentTemplate]();
        }
    }
    
    saveDrawing() {
        const link = document.createElement('a');
        link.download = `drawing-${Date.now()}.png`;
        link.href = this.canvas.toDataURL();
        link.click();
    }
    
    backToTemplates() {
        document.querySelector('.drawing-section').style.display = 'none';
        document.querySelector('.templates-section').style.display = 'block';
        this.currentTemplate = null;
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new DrawingGame();
});
