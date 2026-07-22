@extends('layouts.app')

@section(section: 'title', content: 'Сотрудник')

@section(section: 'content')
    <section class="user">
        <div class="container">
            <div class="user__wrapper">
                <h1 class="user__title">Информация о&nbsp;сотруднике</h1>
                <div class="user__content">
                        <form class="user-card" action="#" method="POST" id="user-card">
                            <div class="user-card__content">
                                <div class="custom-input">
                                    <label class="custom-input__label" for="user-card-name">Имя</label>
                                    <input class="custom-input__field" type="text" name="name" id="user-card-name"
                                    value=""value="" disabled>
                                </div>
                                <div class="custom-input">
                                    <label class="custom-input__label" for="user-card-surname">Фамилия</label>
                                    <input class="custom-input__field" type="text" name="surname" id="user-card-surname"
                                    value="" disabled>
                                </div>
                                <div class="custom-input">
                                    <label class="custom-input__label" for="user-card-email">Email</label>
                                    <input class="custom-input__field" type="email" name="email" id="user-card-email"
                                    value="" disabled>
                                </div>
                                <div class="custom-input">
                                    <label class="custom-input__label" for="user-card-reg-date">Дата регистрации</label>
                                    <input class="custom-input__field" type="text" name="reg-date" id="user-card-reg-date"
                                    value="" disabled>
                                </div>
                                <div class="custom-input">
                                    <label class="custom-input__label" for="user-card-update-date">Дата обновления информации</label>
                                    <input class="custom-input__field" type="text" name="update-date" id="user-card-update-date"
                                    value="" disabled>
                                </div>
                            </div>
                            <a class="btn btn--large user-card__btn" href="{{ route(name: 'users.resume.index', parameters: $id) }}">Загрузить pdf</a>
                            <div class="user-card__group">
                                <a class="btn btn--small" href="{{ route(name: 'users.edit.index', parameters: $id) }}">Редактировать</a>
                                <a class="btn btn--small btn--color-red" href="{{ route(name: 'users.delete.index', parameters: $id) }}">Удалить</a>
                            </div>
                            <a class="btn btn--large btn--secondary" href="{{ route(name: 'users.index') }}">Вернуться к списку</a>
                        </form>
                </div>
            </div>
        </div>
    </section>
@endsection