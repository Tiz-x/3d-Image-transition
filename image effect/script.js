
       const images = [
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&h=600&fit=crop',
            'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=900&h=600&fit=crop',
            'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=900&h=600&fit=crop',
            'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&h=600&fit=crop',
            'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=900&h=600&fit=crop'
        ];

        let currentImageIndex = 0;
        const numSlices = 10;

        function initializeSlices() {
            const wrapper = document.getElementById('imageWrapper');
            wrapper.innerHTML = '';
            
            for (let i = 0; i < numSlices; i++) {
                const slice = document.createElement('div');
                slice.className = 'slice';
                slice.style.top = `${i * 10}%`;
                
                const img = document.createElement('img');
                img.src = images[currentImageIndex];
                img.style.top = `${-i * 100}%`;
                
                slice.appendChild(img);
                wrapper.appendChild(slice);
            }
        }

        function transitionImage(effect) {
            const nextIndex = (currentImageIndex + 1) % images.length;
            const slices = document.querySelectorAll('.slice');
            
            slices.forEach((slice, index) => {
                let delay = 0;
                
                switch(effect) {
                    case 'cascade':
                        delay = index * 100;
                        break;
                    case 'wave':
                        delay = Math.abs(index - numSlices/2) * 80;
                        break;
                    case 'random':
                        delay = Math.random() * 600;
                        break;
                    case 'sync':
                        delay = 0;
                        break;
                }
                
                setTimeout(() => {
                    slice.classList.add('transitioning');
                }, delay);
                
                setTimeout(() => {
                    const img = slice.querySelector('img');
                    img.src = images[nextIndex];
                }, delay + 400);
                
                setTimeout(() => {
                    slice.classList.remove('transitioning');
                }, delay + 800);
            });
            
            currentImageIndex = nextIndex;
            updateThumbnails();
        }

        function createThumbnails() {
            const selector = document.getElementById('imageSelector');
            images.forEach((src, index) => {
                const thumb = document.createElement('img');
                thumb.src = src;
                thumb.className = 'thumbnail';
                if (index === currentImageIndex) thumb.classList.add('active');
                thumb.onclick = () => transitionToImage(index);
                selector.appendChild(thumb);
            });
        }

        function transitionToImage(index) {
            if (index === currentImageIndex) return;
            
            currentImageIndex = index - 1;
            transitionImage('cascade');
        }

        function updateThumbnails() {
            const thumbs = document.querySelectorAll('.thumbnail');
            thumbs.forEach((thumb, index) => {
                thumb.classList.toggle('active', index === currentImageIndex);
            });
        }

        // Initialize
        initializeSlices();
        createThumbnails();