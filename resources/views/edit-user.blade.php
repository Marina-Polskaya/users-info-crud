@extends('layouts.app')

@section(section: 'title', content: 'Редактировать информацию о сотруднике')

@section(section: 'content')
    <section class="user">
        <div class="container">
            <div class="user__wrapper">
                <h1 class="user__title">Редактирование информации о&nbsp;сотруднике</h1>
                <div class="user__content">
                    <form class="user-card" action="{{ route(name: 'api.users.update', parameters: $id) }}" method="POST"
                        id="user-card">
                        @csrf
                        @method('PATCH')
                        <div class="user-card__content">
                            <div class="user-card__field">
                                <div class="custom-input">
                                    <label class="custom-input__label" for="user-card-name">Имя</label>
                                    <input class="custom-input__field" type="text" name="name" id="user-card-name" maxlength="50"
                                        required>
                                </div>
                                <div class="user-card__error" id="name-error"></div>
                            </div>
                            <div class="user-card__field">

                                <div class="custom-input">
                                    <label class="custom-input__label" for="user-card-surname">Фамилия</label>
                                    <input class="custom-input__field" type="text" name="surname" id="user-card-surname"
                                        maxlength="50" required>
                                </div>
                                <div class="user-card__error" id="surname-error"></div>
                            </div>
                            <div class="user-card__field">
                                <div class="custom-input">
                                    <label class="custom-input__label" for="user-card-email">Email</label>
                                    <input class="custom-input__field" type="email" name="email" id="user-card-email" required>
                                </div>
                                <div class="user-card__error" id="email-error"></div>
                            </div>
                        </div>
                        <button class="btn btn--large" type="submit">Сохранить</button>
                        <a class="btn btn--large btn--secondary"
                            href="{{ route(name: 'users.show', parameters: $id) }}">Отменить</a>
                    </form>
                </div>
            </div>
        </div>
    </section>
@endsection