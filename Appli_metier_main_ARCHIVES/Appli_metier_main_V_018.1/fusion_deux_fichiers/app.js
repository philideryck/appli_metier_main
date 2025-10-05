
        let data1 = [];
        let data2 = [];
        let mergedData = [];
        let filteredData = [];
        let febChartInstance = null;
        let entreeChartInstance = null;

        // Charger le premier fichier CSV
        document.getElementById('file1').addEventListener('change', function (event) {
            const file = event.target.files[0];
            Papa.parse(file, {
                header: true,
                dynamicTyping: true,
                complete: function (results) {
                    data1 = results.data;
                    updateCombo(Object.keys(data1[0]), 'combo-pivot');
                    updateCombo(Object.keys(data1[0]), 'combo-columns');
                }
            });
        });

        // Charger le deuxième fichier CSV
        document.getElementById('file2').addEventListener('change', function (event) {
            const file = event.target.files[0];
            Papa.parse(file, {
                header: true,
                dynamicTyping: true,
                complete: function (results) {
                    data2 = results.data;
                }
            });
        });

        // Mettre à jour la liste déroulante avec les clés
        function updateCombo(keys, comboId) {
            const combo = document.getElementById(comboId);
            combo.innerHTML = ''; // Vider la liste
            keys.forEach(key => {
                const option = document.createElement('option');
                option.value = key;
                option.textContent = key;
                combo.appendChild(option);
            });
        }

        // Fonction pour fusionner les deux tableaux
        function mergeData(data1, data2, key) {
            const mergedData = [];

            // Créer un index pour data2 basé sur la clé choisie
            const data2Index = {};
            data2.forEach(item => {
                data2Index[item[key]] = item;
            });

            // Fusionner data1 avec data2 en fonction de la clé
            data1.forEach(item => {
                const matchedItem = data2Index[item[key]] || {};
                mergedData.push({
                    ...item, // Contenu du premier tableau
                    ...matchedItem // Contenu du deuxième tableau
                });
            });

            return mergedData;
        }

        // Afficher le tableau fusionné et filtré
        function displayResult(result, columnsToShow) {
            const tableHead = document.getElementById('tableHead');
            const tableBody = document.getElementById('tableBody');

            // Vider le tableau avant de l'utiliser
            tableHead.innerHTML = '';
            tableBody.innerHTML = '';

            if (result.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="100%">Aucune donnée à afficher</td></tr>';
                return;
            }

            // Créer l'en-tête du tableau
            const headerRow = document.createElement('tr');
            columnsToShow.forEach(header => {
                const th = document.createElement('th');
                th.textContent = header;
                headerRow.appendChild(th);
            });
            tableHead.appendChild(headerRow);

            // Ajouter les données au corps du tableau
            result.forEach((row, rowIndex) => {
                const tr = document.createElement('tr');
                tr.addEventListener('dblclick', function () {
                    showModalDetails(row);
                });
                columnsToShow.forEach(header => {
                    const td = document.createElement('td');
                    td.textContent = row[header] || ''; // Afficher vide si la valeur est undefined
                    tr.appendChild(td);
                });
                tableBody.appendChild(tr);
            });
        }

        // Fonction pour montrer les détails dans un modal et créer les graphiques
        function showModalDetails(row) {
            const modalTableBody = document.getElementById('modalTableBody');
            modalTableBody.innerHTML = ''; // Clear previous data

            const febData = [];
            const entreeComptesData = [];
            const chartLabels = [];

            Object.keys(row).forEach(col => {
                if (col.startsWith('FEB') || col.startsWith('Entrée dans les comptes ')) {
                    const tr = document.createElement('tr');
                    const tdCol = document.createElement('td');
                    tdCol.textContent = col;
                    const tdValue = document.createElement('td');
                    tdValue.textContent = row[col];
                    tr.appendChild(tdCol);
                    tr.appendChild(tdValue);
                    modalTableBody.appendChild(tr);

                    // Ajouter les données dans le graphique
                    chartLabels.push(col);
                    if (col.startsWith('FEB')) {
                        febData.push(parseFloat(row[col]) || 0);
                    } else if (col.startsWith('Entrée dans les comptes ')) {
                        entreeComptesData.push(parseFloat(row[col]) || 0);
                    }
                }
            });

            // Trier les données par ordre décroissant
            const sortedFebData = chartLabels
                .map((label, index) => ({ label, value: febData[index] }))
                .sort((a, b) => b.value - a.value);

            const sortedEntreeData = chartLabels
                .map((label, index) => ({ label, value: entreeComptesData[index] }))
                .sort((a, b) => b.value - a.value);

            const febLabels = sortedFebData.map(item => item.label);
            const febValues = sortedFebData.map(item => item.value);

            const entreeLabels = sortedEntreeData.map(item => item.label);
            const entreeValues = sortedEntreeData.map(item => item.value);

            // Créer ou mettre à jour les graphiques
            if (febChartInstance) {
                febChartInstance.destroy(); // Supprimer l'ancien graphique s'il existe
            }

            const ctxFeb = document.getElementById('chart-feb').getContext('2d');
            febChartInstance = new Chart(ctxFeb, {
                type: 'bar', // Vous pouvez changer en 'line', 'pie', etc.
                data: {
                    labels: febLabels,
                    datasets: [
                        {
                            label: 'FEB',
                            data: febValues,
                            backgroundColor: 'rgba(75, 192, 192, 0.6)',
                            borderColor: 'rgba(75, 192, 192, 1)',
                            borderWidth: 1
                        }
                    ]
                },
                options: {
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });

            if (entreeChartInstance) {
                entreeChartInstance.destroy(); // Supprimer l'ancien graphique s'il existe
            }

            const ctxEntree = document.getElementById('chart-entree').getContext('2d');
            entreeChartInstance = new Chart(ctxEntree, {
                type: 'bar',
                data: {
                    labels: entreeLabels,
                    datasets: [
                        {
                            label: 'Entrée dans les comptes',
                            data: entreeValues,
                            backgroundColor: 'rgba(153, 102, 255, 0.6)',
                            borderColor: 'rgba(153, 102, 255, 1)',
                            borderWidth: 1
                        }
                    ]
                },
                options: {
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });

            // Afficher le modal
            const modal = new bootstrap.Modal(document.getElementById('detailModal'));
            modal.show();
        }

        // Générer les filtres pour chaque colonne
        function generateFilters(columns) {
            const filterContainer = document.getElementById('filter-container');
            filterContainer.innerHTML = ''; // Clear existing filters

            columns.forEach(col => {
                const uniqueValues = [...new Set(mergedData.map(row => row[col]))];

                const filterDiv = document.createElement('div');
                filterDiv.classList.add('col-md-4', 'mb-3');

                const label = document.createElement('label');
                label.textContent = `Filtrer par ${col}:`;
                filterDiv.appendChild(label);

                const select = document.createElement('select');
                select.classList.add('form-select');
                select.setAttribute('data-column', col);
                select.innerHTML = `<option value="">Tous</option>`;
                uniqueValues.forEach(value => {
                    const option = document.createElement('option');
                    option.value = value;
                    option.textContent = value;
                    select.appendChild(option);
                });

                select.addEventListener('change', function () {
                    applyFilters();
                });

                filterDiv.appendChild(select);
                filterContainer.appendChild(filterDiv);
            });
        }

        // Appliquer les filtres sur les données
        function applyFilters() {
            const selectedColumns = Array.from(document.getElementById('combo-columns').selectedOptions).map(option => option.value);
            const filters = Array.from(document.querySelectorAll('#filter-container select')).reduce((acc, select) => {
                if (select.value) {
                    acc[select.getAttribute('data-column')] = select.value;
                }
                return acc;
            }, {});

            filteredData = mergedData.filter(row => {
                return Object.keys(filters).every(col => row[col] == filters[col]);
            });

            displayResult(filteredData, selectedColumns);
        }

        // Réinitialiser les filtres
        function resetFilters() {
            Array.from(document.querySelectorAll('#filter-container select')).forEach(select => {
                select.value = '';
            });
            applyFilters(); // Réinitialise à l'état original
        }

        // Exporter les données filtrées en CSV
        function exportToCSV(filename, data) {
            const csv = Papa.unparse(data);
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            saveAs(blob, filename);
        }

        // Écouter le bouton de fusion
        document.getElementById('mergeBtn').addEventListener('click', function () {
            const selectedKey = document.getElementById('combo-pivot').value;
            const selectedColumns = Array.from(document.getElementById('combo-columns').selectedOptions).map(option => option.value);

            if (data1.length > 0 && data2.length > 0 && selectedKey) {
                mergedData = mergeData(data1, data2, selectedKey);
                filteredData = mergedData; // Initially all data is filtered
                displayResult(mergedData, selectedColumns);
                generateFilters(selectedColumns);
            } else {
                alert('Veuillez charger les fichiers CSV et choisir une colonne.');
            }
        });

        // Écouter le bouton de réinitialisation
        document.getElementById('resetBtn').addEventListener('click', resetFilters);

        // Export des données filtrées
        document.getElementById('exportBtn').addEventListener('click', function () {
            exportToCSV('exported_data.csv', filteredData);
        });

        // Export des colonnes FEB
        document.getElementById('exportFebBtn').addEventListener('click', function () {
            const febData = filteredData.map(row => {
                return Object.keys(row).reduce((acc, key) => {
                    if (key.startsWith('FEB')) acc[key] = row[key];
                    return acc;
                }, {});
            });
            febData.sort((a, b) => b['FEB'] - a['FEB']);
            exportToCSV('CSV_FEB.csv', febData);
        });

        // Export des colonnes Entrées
        document.getElementById('exportEntreeBtn').addEventListener('click', function () {
            const entreeData = filteredData.map(row => {
                return Object.keys(row).reduce((acc, key) => {
                    if (key.startsWith('Entrée dans les comptes')) acc[key] = row[key];
                    return acc;
                }, {});
            });
            entreeData.sort((a, b) => b['Entrée dans les comptes'] - a['Entrée dans les comptes']);
            exportToCSV('CSV_ENTREES.csv', entreeData);
        });

        // Masquer le popup d'information après 5 secondes
        setTimeout(() => {
            document.getElementById('popup-message').style.display = 'none';
        }, 5000);
   
