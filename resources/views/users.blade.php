@extends('layouts.app')

@section(section: 'title', content: 'Сотрудники')

@section(section: 'content')
    <section class="users">
        <div class="container">
            <div class="users__wrapper">
                <h1 class="users__title">Сотрудники</h1>
                <div class="users__content">
                    <div class="users__add-wrapper">
                        <a class="users__add-link btn" href="{{ route(name: 'users.create') }}">Добавить сотрудника</a>
                    </div>
                    <div class="users__info"></div>
                </div>
            </div>
        </div>
    </section>
@endsection