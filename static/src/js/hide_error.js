/** @odoo-module **/

// Simple and effective error hiding for Odoo 18
(function() {
    'use strict';

    // 1. Hide error dialogs on page load
    document.addEventListener('DOMContentLoaded', function() {
        hideErrorDialogs();
    });

    // 2. Monitor for dynamically added error dialogs
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.addedNodes) {
                mutation.addedNodes.forEach(function(node) {
                    if (node.nodeType === 1) {
                        hideErrorInNode(node);
                    }
                });
            }
        });
    });

    // Start observing when DOM is ready
    if (document.body) {
        observer.observe(document.body, { childList: true, subtree: true });
    } else {
        document.addEventListener('DOMContentLoaded', function() {
            observer.observe(document.body, { childList: true, subtree: true });
        });
    }

    // 3. Function to hide error dialogs
    function hideErrorDialogs() {
        // Hide modal dialogs with missing record errors
        const modals = document.querySelectorAll('.modal, .o_dialog, .o_error_dialog');
        modals.forEach(function(modal) {
            const content = modal.textContent || modal.innerText || '';
            if (isMissingRecordError(content)) {
                modal.style.display = 'none';
                console.log('Missing record modal hidden');

                // Also hide the backdrop
                const backdrop = document.querySelector('.modal-backdrop, .o_dialog_backdrop');
                if (backdrop) {
                    backdrop.style.display = 'none';
                }
            }
        });

        // Hide any error messages
        const errorElements = document.querySelectorAll('[class*="error"], [class*="alert"]');
        errorElements.forEach(function(element) {
            const content = element.textContent || element.innerText || '';
            if (isMissingRecordError(content)) {
                element.style.display = 'none';
                console.log('Missing record error element hidden');
            }
        });
    }

    // 4. Function to hide errors in a specific node
    function hideErrorInNode(node) {
        if (node.classList && (
            node.classList.contains('modal') ||
            node.classList.contains('o_dialog') ||
            node.classList.contains('o_error_dialog')
        )) {
            const content = node.textContent || node.innerText || '';
            if (isMissingRecordError(content)) {
                node.style.display = 'none';
                console.log('Missing record dialog hidden');
            }
        }

        // Check child elements
        const errorElements = node.querySelectorAll ? node.querySelectorAll('.modal, .o_dialog, .o_error_dialog, [class*="error"]') : [];
        errorElements.forEach(function(element) {
            const content = element.textContent || element.innerText || '';
            if (isMissingRecordError(content)) {
                element.style.display = 'none';
                console.log('Missing record error hidden in child');
            }
        });
    }

    // 5. Function to check if content contains missing record error
    function isMissingRecordError(content) {
        return content && (
            content.includes('Missing Record') ||
            content.includes('Record does not exist') ||
            content.includes('has been deleted') ||
            content.includes('stock.picking(480)') ||
            content.includes('stock.picking') && content.includes('deleted')
        );
    }

    // 6. Override console.error to catch backend errors
    const originalConsoleError = console.error;
    console.error = function() {
        const args = Array.prototype.slice.call(arguments);
        const message = args.join(' ');

        if (isMissingRecordError(message)) {
            console.log('Backend error suppressed:', message);
            return;
        }

        originalConsoleError.apply(console, args);
    };

    // 7. Override window.alert
    const originalAlert = window.alert;
    window.alert = function(message) {
        if (isMissingRecordError(message)) {
            console.log('Alert suppressed:', message);
            return;
        }
        originalAlert(message);
    };

    // 8. Run periodically to catch any missed dialogs
    setInterval(hideErrorDialogs, 1000);

})();