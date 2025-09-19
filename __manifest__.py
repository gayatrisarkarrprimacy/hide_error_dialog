{
    'name': 'Hide Error Dialog',
    'version': '18.0.1.0.0',
    'category': 'Technical',
    'summary': 'Hide missing record error dialogs',
    'depends': ['base', 'web'],
    'data': [],
    'assets': {
        'web.assets_backend': [
            'hide_error_dialog/static/src/js/hide_error.js',
        ],
    },
    'installable': True,
    'auto_install': False,
}