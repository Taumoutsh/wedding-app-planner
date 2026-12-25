export const translations = {
  en: {
    // Common / shared
    common: {
      dragToReorder: 'Drag to reorder',
      darkTheme: 'Switch to night theme',
      lightTheme: 'Switch to day theme',
    },

    // LoginForm
    loginForm: {
      heading: 'Mariage Tomarea',
      username: 'Username',
      password: 'Password',
      signingIn: 'Signing in...',
      signIn: 'Sign In',
      loginFailed: 'Login failed',
    },

    // Dashboard
    dashboard: {
      heading: 'Mariage Tomarea',
      welcome: 'Welcome, {username}',
      logout: 'Logout',
      menu: 'Settings',
      progressCaption: 'complete',
      budgetCaption: 'budget',
      doneSummary: '{done} of {total} subtasks done.',
      lateOne: '1 is overdue.',
      lateMany: '{count} are overdue.',
      addCategory: '+ Add Category',
      addCategoryMobile: 'Category',
      loading: 'Loading...',
      noCategoriesEmpty: 'No categories yet. Create your first one!',
      createCategory: '+ Create Category',
      remainingOnly: 'In progress',
      todoListButton: 'Todo list',
      hideSpending: 'Hide amounts',
      showSpending: 'Show amounts',
      backToAll: 'Back',
      allDone: 'Nothing left — everything is complete! 🎉',
    },

    // CategoryCard
    categoryCard: {
      openCount: '{count} to do',
      allDone: 'Done',
      expand: 'Expand category',
      collapse: 'Collapse category',
      editCategory: 'Edit category',
      deleteCategory: 'Delete category',
      noTasks: 'No tasks yet',
      addTask: '+ Add Task',
      deleteTitle: 'Delete Category',
      deleteMessage: 'Are you sure you want to delete "{name}"? This will also delete all tasks and subtasks within this category.',
    },

    // CategoryFormModal
    categoryFormModal: {
      editTitle: 'Edit Category',
      createTitle: 'Create Category',
      categoryName: 'Category Name',
      cancel: 'Cancel',
      saving: 'Saving...',
      update: 'Update',
      create: 'Create',
      saveFailed: 'Failed to save category',
    },

    // TaskCard
    taskCard: {
      expand: 'Expand task',
      collapse: 'Collapse task',
      editTask: 'Edit task',
      deleteTask: 'Delete task',
      noSubtasks: 'No subtasks yet',
      addSubtask: '+ Add Subtask',
      deleteTitle: 'Delete Task',
      deleteMessage: 'Are you sure you want to delete "{title}"? This will also delete all subtasks within this task.',
    },

    // TaskFormModal
    taskFormModal: {
      editTitle: 'Edit Task',
      createTitle: 'Create Task',
      taskTitle: 'Task Title',
      comment: 'Comment',
      cancel: 'Cancel',
      saving: 'Saving...',
      update: 'Update',
      create: 'Create',
      saveFailed: 'Failed to save task',
    },

    // SubtaskFormModal
    subtaskFormModal: {
      editTitle: 'Edit Subtask',
      createTitle: 'Create Subtask',
      subtaskTitle: 'Subtask Title',
      comment: 'Comment',
      dateLabel: 'Date (Optional)',
      clearDate: 'Clear date',
      progress: 'Progress (%)',
      weight: 'Weight',
      price: 'Price (Optional)',
      link: 'Link (Optional)',
      urgent: 'Urgent',
      important: 'Important',
      cancel: 'Cancel',
      saving: 'Saving...',
      update: 'Update',
      create: 'Create',
      saveFailed: 'Failed to save subtask',
    },

    // SubtaskItem
    subtaskItem: {
      late: 'Overdue',
      weight: 'weight {weight}',
      editSubtask: 'Edit subtask',
      deleteSubtask: 'Delete subtask',
      addToTodo: 'Add to todo list',
      removeFromTodo: 'Remove from todo list',
      dateLabel: 'Date:',
      linkLabel: 'Link',
      deleteTitle: 'Delete Subtask',
      deleteMessage: 'Are you sure you want to delete "{title}"?',
    },

    // TodoListView
    todo: {
      viewTitle: 'My todo list',
      empty: 'Your todo list is empty. Add subtasks with the ☑ button on each one.',
      check: 'Remove from todo list',
    },

    // AdminPage
    admin: {
      title: 'Administration',
      back: 'Back',
      loading: 'Loading…',
      loadFailed: 'Failed to load admin data',
      actionFailed: 'Action failed',
      weddings: 'Weddings',
      weddingNamePlaceholder: 'New wedding name',
      create: 'Create',
      current: 'Current',
      weddingMeta: '{users} accounts · {categories} categories',
      rename: 'Rename',
      delete: 'Delete',
      save: 'Save',
      cancel: 'Cancel',
      cannotDeleteCurrent: 'Switch to another wedding before deleting this one',
      accounts: 'Accounts',
      noAccounts: 'No accounts for this wedding yet.',
      usernamePlaceholder: 'Username',
      createAccount: 'Create account',
      adminBadge: 'Admin',
      resetPassword: 'Reset password',
      grantAdmin: 'Make admin',
      revokeAdmin: 'Revoke admin',
      cannotRevokeSelf: 'You cannot revoke your own admin rights',
      cannotDeleteSelf: 'You cannot delete your own account',
      passwordFor: 'Password for {username}',
      passwordHint: "Copy it now — it won't be shown again.",
      copy: 'Copy',
      copied: 'Copied!',
      close: 'Close',
      deleteWeddingTitle: 'Delete wedding',
      deleteWeddingMessage: 'Delete "{name}"? This permanently removes its categories, tasks, subtasks and accounts.',
      deleteUserTitle: 'Delete account',
      deleteUserMessage: 'Delete the account "{name}"?',
    },

    // ConfirmDialog
    confirmDialog: {
      delete: 'Delete',
      cancel: 'Cancel',
    },

    // Export
    search: {
      placeholder: 'Search a subtask by name or date…',
      noResults: 'No subtask found',
      clear: 'Clear search',
    },
    export: {
      button: 'Export',
      exporting: 'Exporting…',
      fileName: 'wedding-planner',
      detailSheet: 'Detail',
      summarySheet: 'Summary',
      col: {
        element: 'Category / Task / Subtask',
        category: 'Category',
        comment: 'Comment',
        deadline: 'Deadline',
        assignee: 'Created by',
        progress: 'Progress',
        weight: 'Weight',
        price: 'Price',
        include: 'Include',
        link: 'Link',
      },
      includeHint: 'Set to ✓ to include this spending in the totals, or ✗ to exclude it. Subtotals, category totals and the grand total update automatically.',
      subtotal: 'Subtotal — {name}',
      categoryTotal: 'Total — {name}',
      grandTotal: 'GRAND TOTAL',
      tasksCount: 'Tasks',
      subtasksCount: 'Subtasks',
      avgProgress: 'Avg. progress',
      totalPrice: 'Total price',
      chartBudget: 'Budget by category (€)',
      chartProgress: 'Average progress by category (%)',
    },
  },

  fr: {
    // Common / shared
    common: {
      dragToReorder: 'Glisser pour réordonner',
      darkTheme: 'Passer en thème nuit',
      lightTheme: 'Passer en thème jour',
    },

    // LoginForm
    loginForm: {
      heading: 'Mariage Tomarea',
      username: 'Nom d\'utilisateur',
      password: 'Mot de passe',
      signingIn: 'Connexion en cours...',
      signIn: 'Se connecter',
      loginFailed: 'Échec de la connexion',
    },

    // Dashboard
    dashboard: {
      heading: 'Mariage Tomarea',
      welcome: 'Bienvenue, {username}',
      logout: 'Déconnexion',
      menu: 'Paramètres',
      progressCaption: 'd’avancement',
      budgetCaption: 'de budget',
      doneSummary: '{done} sous-tâches terminées sur {total}.',
      lateOne: '1 est en retard.',
      lateMany: '{count} sont en retard.',
      addCategory: '+ Ajouter une catégorie',
      addCategoryMobile: '+ Catégorie',
      loading: 'Chargement...',
      noCategoriesEmpty: 'Aucune catégorie pour le moment. Créez la première !',
      createCategory: '+ Créer une catégorie',
      remainingOnly: 'En cours',
      todoListButton: 'Liste de tâches',
      hideSpending: 'Masquer les montants',
      showSpending: 'Afficher les montants',
      backToAll: 'Retour',
      allDone: 'Plus rien à faire — tout est terminé ! 🎉',
    },

    // CategoryCard
    categoryCard: {
      openCount: '{count} à faire',
      allDone: 'Terminé',
      expand: 'Déplier la catégorie',
      collapse: 'Replier la catégorie',
      editCategory: 'Modifier la catégorie',
      deleteCategory: 'Supprimer la catégorie',
      noTasks: 'Aucune tâche pour le moment',
      addTask: '+ Ajouter une tâche',
      deleteTitle: 'Supprimer la catégorie',
      deleteMessage: 'Êtes-vous sûr de vouloir supprimer « {name} » ? Cela supprimera également toutes les tâches et sous-tâches de cette catégorie.',
    },

    // CategoryFormModal
    categoryFormModal: {
      editTitle: 'Modifier la catégorie',
      createTitle: 'Créer une catégorie',
      categoryName: 'Nom de la catégorie',
      cancel: 'Annuler',
      saving: 'Enregistrement...',
      update: 'Mettre à jour',
      create: 'Créer',
      saveFailed: 'Échec de l\'enregistrement de la catégorie',
    },

    // TaskCard
    taskCard: {
      expand: 'Déplier la tâche',
      collapse: 'Replier la tâche',
      editTask: 'Modifier la tâche',
      deleteTask: 'Supprimer la tâche',
      noSubtasks: 'Aucune sous-tâche pour le moment',
      addSubtask: '+ Ajouter une sous-tâche',
      deleteTitle: 'Supprimer la tâche',
      deleteMessage: 'Êtes-vous sûr de vouloir supprimer « {title} » ? Cela supprimera également toutes les sous-tâches de cette tâche.',
    },

    // TaskFormModal
    taskFormModal: {
      editTitle: 'Modifier la tâche',
      createTitle: 'Créer une tâche',
      taskTitle: 'Titre de la tâche',
      comment: 'Commentaire',
      cancel: 'Annuler',
      saving: 'Enregistrement...',
      update: 'Mettre à jour',
      create: 'Créer',
      saveFailed: 'Échec de l\'enregistrement de la tâche',
    },

    // SubtaskFormModal
    subtaskFormModal: {
      editTitle: 'Modifier la sous-tâche',
      createTitle: 'Créer une sous-tâche',
      subtaskTitle: 'Titre de la sous-tâche',
      comment: 'Commentaire',
      dateLabel: 'Date (Optionnel)',
      clearDate: 'Effacer la date',
      progress: 'Progression (%)',
      weight: 'Poids',
      price: 'Prix (Optionnel)',
      link: 'Lien (Optionnel)',
      urgent: 'Urgent',
      important: 'Important',
      cancel: 'Annuler',
      saving: 'Enregistrement...',
      update: 'Mettre à jour',
      create: 'Créer',
      saveFailed: 'Échec de l\'enregistrement de la sous-tâche',
    },

    // SubtaskItem
    subtaskItem: {
      late: 'En retard',
      weight: 'poids {weight}',
      editSubtask: 'Modifier la sous-tâche',
      deleteSubtask: 'Supprimer la sous-tâche',
      addToTodo: 'Ajouter à la liste de tâches',
      removeFromTodo: 'Retirer de la liste de tâches',
      dateLabel: 'Date :',
      linkLabel: 'Lien',
      deleteTitle: 'Supprimer la sous-tâche',
      deleteMessage: 'Êtes-vous sûr de vouloir supprimer « {title} » ?',
    },

    // TodoListView
    todo: {
      viewTitle: 'Ma liste de tâches',
      empty: 'Votre liste de tâches est vide. Ajoutez des sous-tâches avec le bouton ☑ sur chacune.',
      check: 'Retirer de la liste de tâches',
    },

    // AdminPage
    admin: {
      title: 'Administration',
      back: 'Retour',
      loading: 'Chargement…',
      loadFailed: 'Échec du chargement des données d’administration',
      actionFailed: 'L’action a échoué',
      weddings: 'Mariages',
      weddingNamePlaceholder: 'Nom du nouveau mariage',
      create: 'Créer',
      current: 'Actuel',
      weddingMeta: '{users} comptes · {categories} catégories',
      rename: 'Renommer',
      delete: 'Supprimer',
      save: 'Enregistrer',
      cancel: 'Annuler',
      cannotDeleteCurrent: 'Basculez vers un autre mariage avant de supprimer celui-ci',
      accounts: 'Comptes',
      noAccounts: 'Aucun compte pour ce mariage.',
      usernamePlaceholder: 'Nom d’utilisateur',
      createAccount: 'Créer un compte',
      adminBadge: 'Admin',
      resetPassword: 'Réinitialiser le mot de passe',
      grantAdmin: 'Rendre admin',
      revokeAdmin: 'Retirer admin',
      cannotRevokeSelf: 'Vous ne pouvez pas retirer vos propres droits d’administrateur',
      cannotDeleteSelf: 'Vous ne pouvez pas supprimer votre propre compte',
      passwordFor: 'Mot de passe pour {username}',
      passwordHint: 'Copiez-le maintenant — il ne sera plus affiché.',
      copy: 'Copier',
      copied: 'Copié !',
      close: 'Fermer',
      deleteWeddingTitle: 'Supprimer le mariage',
      deleteWeddingMessage: 'Supprimer « {name} » ? Cela supprime définitivement ses catégories, tâches, sous-tâches et comptes.',
      deleteUserTitle: 'Supprimer le compte',
      deleteUserMessage: 'Supprimer le compte « {name} » ?',
    },

    // ConfirmDialog
    confirmDialog: {
      delete: 'Supprimer',
      cancel: 'Annuler',
    },

    // Export
    search: {
      placeholder: 'Rechercher une sous-tâche par nom ou date…',
      noResults: 'Aucune sous-tâche trouvée',
      clear: 'Effacer la recherche',
    },
    export: {
      button: 'Exporter',
      exporting: 'Export en cours…',
      fileName: 'mariage',
      detailSheet: 'Détail',
      summarySheet: 'Résumé',
      col: {
        element: 'Catégorie / Tâche / Sous-tâche',
        category: 'Catégorie',
        comment: 'Commentaire',
        deadline: 'Échéance',
        assignee: 'Créé par',
        progress: 'Progression',
        weight: 'Poids',
        price: 'Prix',
        include: 'Inclure',
        link: 'Lien',
      },
      includeHint: 'Mettez ✓ pour inclure cette dépense dans les totaux, ou ✗ pour l’exclure. Les sous-totaux, totaux par catégorie et le total général se mettent à jour automatiquement.',
      subtotal: 'Sous-total — {name}',
      categoryTotal: 'Total — {name}',
      grandTotal: 'TOTAL GÉNÉRAL',
      tasksCount: 'Tâches',
      subtasksCount: 'Sous-tâches',
      avgProgress: 'Progression moy.',
      totalPrice: 'Prix total',
      chartBudget: 'Budget par catégorie (€)',
      chartProgress: 'Progression moyenne par catégorie (%)',
    },
  },
} as const;

export type Language = 'en' | 'fr';
