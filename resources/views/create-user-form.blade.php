@extends('layouts.app')

@section(section: 'title', content: 'Добавление нового сотрудника')

@section(section: 'content')
    <section class="add-user">
        <div class="container">
            <div class="add-user__wrapper">
                <h1 class="add-user__title">Добавление нового сотрудника</h1>
                <form class="user-card" action="{{ route(name: 'api.users.store') }}" method="POST" id="add-user-form">
                    @csrf
                    <div class="user-card__content">
                        <div class="user-card__field">
                            <div class="custom-input">
                                <label class="custom-input__label" for="name">Имя</label>
                                <input class="custom-input__field" type="text" name="name" id="name" maxlength="50" required>
                            </div>
                            <div class="user-card__error" id="name-error"></div>
                        </div>
                        <div class="user-card__field">

                            <div class="custom-input">
                                <label class="custom-input__label" for="surname">Фамилия</label>
                                <input class="custom-input__field" type="text" name="surname" id="surname" maxlength="50" required>
                            </div>
                            <div class="user-card__error" id="surname-error"></div>
                        </div>
                        <div class="user-card__field">
                            <div class="custom-input">
                                <label class="custom-input__label" for="email">Email</label>
                                <input class="custom-input__field" type="email" name="email" id="email" required>
                            </div>
                            <div class="user-card__error" id="email-error"></div>
                        </div>
                    </div>
                    <button class="btn btn--large" type="submit">Добавить</button>
                    <a class="btn btn--large btn--secondary" href="{{ route(name: 'users.index') }}">Вернуться
                        к&nbsp;списку</a>
                </form>
            </div>
        </div>
    </section>
@endsection