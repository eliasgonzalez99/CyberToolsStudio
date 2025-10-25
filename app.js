
        // Hash Generator
        async function generateHash() {
            const input = document.getElementById('hashInput').value;
            const algorithm = document.getElementById('hashAlgorithm').value;
            
            if (!input) {
                alert('Por favor ingresa un texto para hashear');
                return;
            }

            try {
                const encoder = new TextEncoder();
                const data = encoder.encode(input);
                const hashBuffer = await crypto.subtle.digest(algorithm, data);
                const hashArray = Array.from(new Uint8Array(hashBuffer));
                const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
                
                document.getElementById('hashResult').textContent = hashHex;
                document.getElementById('hashOutput').style.display = 'block';
            } catch (error) {
                alert('Error al generar hash: ' + error.message);
            }
        }

        // Base64 Encoder/Decoder
        function encodeBase64() {
            const input = document.getElementById('base64Input').value;
            if (!input) {
                alert('Por favor ingresa un texto');
                return;
            }

            try {
                const encoded = btoa(unescape(encodeURIComponent(input)));
                document.getElementById('base64Result').textContent = encoded;
                document.getElementById('base64Output').style.display = 'block';
            } catch (error) {
                alert('Error al codificar: ' + error.message);
            }
        }

        function decodeBase64() {
            const input = document.getElementById('base64Input').value;
            if (!input) {
                alert('Por favor ingresa un texto Base64');
                return;
            }

            try {
                const decoded = decodeURIComponent(escape(atob(input)));
                document.getElementById('base64Result').textContent = decoded;
                document.getElementById('base64Output').style.display = 'block';
            } catch (error) {
                alert('Error al decodificar: el texto no es Base64 válido');
            }
        }

        // Password Generator
        function generatePassword() {
            const length = parseInt(document.getElementById('pwdLength').value);
            const useUppercase = document.getElementById('pwdUppercase').checked;
            const useLowercase = document.getElementById('pwdLowercase').checked;
            const useNumbers = document.getElementById('pwdNumbers').checked;
            const useSymbols = document.getElementById('pwdSymbols').checked;

            let charset = '';
            if (useUppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
            if (useLowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
            if (useNumbers) charset += '0123456789';
            if (useSymbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';

            if (charset === '') {
                alert('Selecciona al menos una opción');
                return;
            }

            let password = '';
            const array = new Uint32Array(length);
            crypto.getRandomValues(array);
            
            for (let i = 0; i < length; i++) {
                password += charset[array[i] % charset.length];
            }

            document.getElementById('passwordResult').textContent = password;
            document.getElementById('passwordOutput').style.display = 'block';
            
            // Calculate entropy
            const entropy = (length * Math.log2(charset.length)).toFixed(2);
            document.getElementById('pwdEntropy').textContent = entropy;
            
            // Determine strength
            let strength = 'Débil';
            if (entropy > 60) strength = 'Fuerte';
            else if (entropy > 40) strength = 'Media';
            
            document.getElementById('pwdStrength').textContent = strength;
            document.getElementById('passwordStats').style.display = 'grid';
        }

        // IP Info Lookup
        async function lookupIP() {
            const ip = document.getElementById('ipInput').value.trim();
            if (!ip) {
                alert('Por favor ingresa una dirección IP');
                return;
            }

            document.getElementById('ipLoading').style.display = 'block';
            document.getElementById('ipResult').style.display = 'none';
            document.getElementById('ipError').style.display = 'none';

            try {
                const response = await fetch(`https://ipapi.co/${ip}/json/`);
                const data = await response.json();

                if (data.error) {
                    throw new Error(data.reason || 'IP no válida');
                }

                document.getElementById('ipAddress').textContent = data.ip || '-';
                document.getElementById('ipCountry').textContent = `${data.country_name || '-'} (${data.country_code || '-'})`;
                document.getElementById('ipCity').textContent = `${data.city || '-'}, ${data.region || '-'}`;
                document.getElementById('ipISP').textContent = data.org || '-';
                document.getElementById('ipCoords').textContent = data.latitude && data.longitude 
                    ? `${data.latitude}, ${data.longitude}` 
                    : '-';
                document.getElementById('ipTimezone').textContent = data.timezone || '-';

                document.getElementById('ipResult').style.display = 'block';
            } catch (error) {
                document.getElementById('ipError').innerHTML = `<div class="alert alert-danger">❌ Error: ${error.message}</div>`;
                document.getElementById('ipError').style.display = 'block';
            } finally {
                document.getElementById('ipLoading').style.display = 'none';
            }
        }

        async function getMyIP() {
            document.getElementById('ipLoading').style.display = 'block';
            document.getElementById('ipResult').style.display = 'none';
            document.getElementById('ipError').style.display = 'none';

            try {
                const response = await fetch('https://ipapi.co/json/');
                const data = await response.json();

                document.getElementById('ipInput').value = data.ip;
                document.getElementById('ipAddress').textContent = data.ip || '-';
                document.getElementById('ipCountry').textContent = `${data.country_name || '-'} (${data.country_code || '-'})`;
                document.getElementById('ipCity').textContent = `${data.city || '-'}, ${data.region || '-'}`;
                document.getElementById('ipISP').textContent = data.org || '-';
                document.getElementById('ipCoords').textContent = data.latitude && data.longitude 
                    ? `${data.latitude}, ${data.longitude}` 
                    : '-';
                document.getElementById('ipTimezone').textContent = data.timezone || '-';

                document.getElementById('ipResult').style.display = 'block';
            } catch (error) {
                document.getElementById('ipError').innerHTML = `<div class="alert alert-danger">❌ Error al obtener IP: ${error.message}</div>`;
                document.getElementById('ipError').style.display = 'block';
            } finally {
                document.getElementById('ipLoading').style.display = 'none';
            }
        }

        // Copy to clipboard utility
        function copyToClipboard(elementId) {
            const text = document.getElementById(elementId).textContent;
            navigator.clipboard.writeText(text).then(() => {
                const btn = event.target;
                const originalText = btn.textContent;
                btn.textContent = '✓ Copiado!';
                btn.style.color = 'var(--success)';
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.color = '';
                }, 2000);
            }).catch(err => {
                alert('Error al copiar: ' + err);
            });
        }
   